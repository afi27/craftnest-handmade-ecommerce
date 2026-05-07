import prisma from "../config/prisma.js";

export const getAdminDashboardStats = async (req, res, next) => {
  try {
    const [
      totalProducts,
      totalCategories,
      totalSubcategories,
      totalOrders,
      totalMessages,
      pendingOrders,
      deliveredOrders,
      recentOrders,
    ] = await Promise.all([
      prisma.product.count(),
      prisma.category.count(),
      prisma.subcategory.count(),
      prisma.order.count(),
      prisma.contactMessage.count(),
      prisma.order.count({
        where: {
          status: "PENDING",
        },
      }),
      prisma.order.count({
        where: {
          status: "DELIVERED",
        },
      }),
      prisma.order.findMany({
        orderBy: {
          createdAt: "desc",
        },
        take: 5,
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      }),
    ]);

    const revenueResult = await prisma.order.aggregate({
      _sum: {
        total: true,
      },
      where: {
        status: {
          not: "CANCELLED",
        },
      },
    });

    const totalRevenue = revenueResult._sum.total || 0;

    return res.status(200).json({
      success: true,
      message: "Admin dashboard stats fetched successfully.",
      data: {
        totalProducts,
        totalCategories,
        totalSubcategories,
        totalOrders,
        totalMessages,
        pendingOrders,
        deliveredOrders,
        totalRevenue,
        recentOrders,
      },
    });
  } catch (error) {
    next(error);
  }
};