import prisma from "../config/prisma.js";

export const createOrder = async (req, res, next) => {
  try {
    const {
      customerName,
      email,
      phone,
      address,
      city,
      notes,
      paymentMethod,
      items,
      deliveryFee,
    } = req.body;

    if (!customerName || !email || !phone || !address || !city) {
      return res.status(400).json({
        success: false,
        message:
          "Customer name, email, phone, address, and city are required.",
      });
    }

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order must contain at least one product.",
      });
    }

    const productIds = items.map((item) => Number(item.productId));

    const products = await prisma.product.findMany({
      where: {
        id: {
          in: productIds,
        },
      },
    });

    if (products.length !== productIds.length) {
      return res.status(404).json({
        success: false,
        message: "One or more products were not found.",
      });
    }

    let subtotal = 0;

    const orderItemsData = items.map((item) => {
      const product = products.find(
        (dbProduct) => dbProduct.id === Number(item.productId)
      );

      const quantity = Number(item.quantity);

      if (!quantity || quantity < 1) {
        throw new Error("Each order item must have a valid quantity.");
      }

      if (product.stock < quantity) {
        throw new Error(
          `${product.name} has only ${product.stock} item(s) available in stock.`
        );
      }

      const itemTotal = product.price * quantity;
      subtotal += itemTotal;

      return {
        productId: product.id,
        quantity,
        price: product.price,
      };
    });

    const finalDeliveryFee =
      deliveryFee !== undefined ? Number(deliveryFee) : 200;

    const total = subtotal + finalDeliveryFee;

    const order = await prisma.$transaction(async (tx) => {
      const createdOrder = await tx.order.create({
        data: {
          customerName: customerName.trim(),
          email: email.toLowerCase().trim(),
          phone: phone.trim(),
          address: address.trim(),
          city: city.trim(),
          notes: notes?.trim() || null,
          paymentMethod: paymentMethod || "Cash on Delivery",
          subtotal,
          deliveryFee: finalDeliveryFee,
          total,
          items: {
            create: orderItemsData,
          },
        },
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      });

      for (const item of orderItemsData) {
        await tx.product.update({
          where: {
            id: item.productId,
          },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });
      }

      return createdOrder;
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully.",
      data: order,
    });
  } catch (error) {
    if (
      error.message?.includes("stock") ||
      error.message?.includes("quantity")
    ) {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }

    next(error);
  }
};

export const getOrders = async (req, res, next) => {
  try {
    const orders = await prisma.order.findMany({
      orderBy: {
        createdAt: "desc",
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      message: "Orders fetched successfully.",
      count: orders.length,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

export const getOrderById = async (req, res, next) => {
  try {
    const orderId = Number(req.params.id);

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "Valid order ID is required.",
      });
    }

    const order = await prisma.order.findUnique({
      where: {
        id: orderId,
      },
      include: {
        items: {
          include: {
            product: {
              include: {
                category: true,
                subcategory: true,
              },
            },
          },
        },
      },
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Order fetched successfully.",
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

export const updateOrderStatus = async (req, res, next) => {
  try {
    const orderId = Number(req.params.id);
    const { status } = req.body;

    if (!orderId) {
      return res.status(400).json({
        success: false,
        message: "Valid order ID is required.",
      });
    }

    const allowedStatuses = [
      "PENDING",
      "CONFIRMED",
      "PROCESSING",
      "SHIPPED",
      "DELIVERED",
      "CANCELLED",
    ];

    if (!status || !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message:
          "Valid status is required. Allowed values: PENDING, CONFIRMED, PROCESSING, SHIPPED, DELIVERED, CANCELLED.",
      });
    }

    const existingOrder = await prisma.order.findUnique({
      where: {
        id: orderId,
      },
    });

    if (!existingOrder) {
      return res.status(404).json({
        success: false,
        message: "Order not found.",
      });
    }

    const updatedOrder = await prisma.order.update({
      where: {
        id: orderId,
      },
      data: {
        status,
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      message: "Order status updated successfully.",
      data: updatedOrder,
    });
  } catch (error) {
    next(error);
  }
};