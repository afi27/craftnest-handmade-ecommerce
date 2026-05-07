import prisma from "../config/prisma.js";
import slugify from "../utils/slugify.js";

export const getProducts = async (req, res, next) => {
  try {
    const { search, categoryId, subcategoryId, featured, sort } = req.query;

    const where = {};

    if (search) {
      where.OR = [
        {
          name: {
            contains: search,
          },
        },
        {
          description: {
            contains: search,
          },
        },
      ];
    }

    if (categoryId) {
      where.categoryId = Number(categoryId);
    }

    if (subcategoryId) {
      where.subcategoryId = Number(subcategoryId);
    }

    if (featured === "true") {
      where.isFeatured = true;
    }

    let orderBy = {
      createdAt: "desc",
    };

    if (sort === "price-low-high") {
      orderBy = {
        price: "asc",
      };
    }

    if (sort === "price-high-low") {
      orderBy = {
        price: "desc",
      };
    }

    if (sort === "name-a-z") {
      orderBy = {
        name: "asc",
      };
    }

    const products = await prisma.product.findMany({
      where,
      orderBy,
      include: {
        category: true,
        subcategory: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Products fetched successfully.",
      count: products.length,
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

export const getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await prisma.product.findMany({
      where: {
        isFeatured: true,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 8,
      include: {
        category: true,
        subcategory: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Featured products fetched successfully.",
      data: products,
    });
  } catch (error) {
    next(error);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const productId = Number(req.params.id);

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Valid product ID is required.",
      });
    }

    const product = await prisma.product.findUnique({
      where: {
        id: productId,
      },
      include: {
        category: true,
        subcategory: true,
      },
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    const relatedProducts = await prisma.product.findMany({
      where: {
        categoryId: product.categoryId,
        id: {
          not: product.id,
        },
      },
      take: 4,
      include: {
        category: true,
        subcategory: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Product fetched successfully.",
      data: {
        product,
        relatedProducts,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      description,
      price,
      image,
      stock,
      categoryId,
      subcategoryId,
      isFeatured,
    } = req.body;

    if (!name || !description || !price || !image || !categoryId) {
      return res.status(400).json({
        success: false,
        message:
          "Name, description, price, image, and category ID are required.",
      });
    }

    const category = await prisma.category.findUnique({
      where: {
        id: Number(categoryId),
      },
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Category not found.",
      });
    }

    if (subcategoryId) {
      const subcategory = await prisma.subcategory.findUnique({
        where: {
          id: Number(subcategoryId),
        },
      });

      if (!subcategory) {
        return res.status(404).json({
          success: false,
          message: "Subcategory not found.",
        });
      }

      if (subcategory.categoryId !== Number(categoryId)) {
        return res.status(400).json({
          success: false,
          message: "Subcategory does not belong to selected category.",
        });
      }
    }

    const baseSlug = slugify(name);
    let finalSlug = baseSlug;
    let counter = 1;

    while (
      await prisma.product.findUnique({
        where: {
          slug: finalSlug,
        },
      })
    ) {
      finalSlug = `${baseSlug}-${counter}`;
      counter += 1;
    }

    const product = await prisma.product.create({
      data: {
        name: name.trim(),
        slug: finalSlug,
        description: description.trim(),
        price: Number(price),
        image: image.trim(),
        stock: Number(stock) || 0,
        isFeatured: Boolean(isFeatured),
        categoryId: Number(categoryId),
        subcategoryId: subcategoryId ? Number(subcategoryId) : null,
      },
      include: {
        category: true,
        subcategory: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Product created successfully.",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const productId = Number(req.params.id);

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Valid product ID is required.",
      });
    }

    const existingProduct = await prisma.product.findUnique({
      where: {
        id: productId,
      },
    });

    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    const {
      name,
      description,
      price,
      image,
      stock,
      categoryId,
      subcategoryId,
      isFeatured,
    } = req.body;

    let updatedSlug = existingProduct.slug;

    if (name && name.trim() !== existingProduct.name) {
      const baseSlug = slugify(name);
      updatedSlug = baseSlug;
      let counter = 1;

      while (
        await prisma.product.findFirst({
          where: {
            slug: updatedSlug,
            id: {
              not: productId,
            },
          },
        })
      ) {
        updatedSlug = `${baseSlug}-${counter}`;
        counter += 1;
      }
    }

    const finalCategoryId = categoryId
      ? Number(categoryId)
      : existingProduct.categoryId;

    if (categoryId) {
      const category = await prisma.category.findUnique({
        where: {
          id: Number(categoryId),
        },
      });

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Category not found.",
        });
      }
    }

    if (subcategoryId) {
      const subcategory = await prisma.subcategory.findUnique({
        where: {
          id: Number(subcategoryId),
        },
      });

      if (!subcategory) {
        return res.status(404).json({
          success: false,
          message: "Subcategory not found.",
        });
      }

      if (subcategory.categoryId !== finalCategoryId) {
        return res.status(400).json({
          success: false,
          message: "Subcategory does not belong to selected category.",
        });
      }
    }

    const product = await prisma.product.update({
      where: {
        id: productId,
      },
      data: {
        name: name?.trim() || existingProduct.name,
        slug: updatedSlug,
        description: description?.trim() || existingProduct.description,
        price: price !== undefined ? Number(price) : existingProduct.price,
        image: image?.trim() || existingProduct.image,
        stock: stock !== undefined ? Number(stock) : existingProduct.stock,
        isFeatured:
          isFeatured !== undefined
            ? Boolean(isFeatured)
            : existingProduct.isFeatured,
        categoryId: finalCategoryId,
        subcategoryId:
          subcategoryId !== undefined
            ? subcategoryId
              ? Number(subcategoryId)
              : null
            : existingProduct.subcategoryId,
      },
      include: {
        category: true,
        subcategory: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Product updated successfully.",
      data: product,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const productId = Number(req.params.id);

    if (!productId) {
      return res.status(400).json({
        success: false,
        message: "Valid product ID is required.",
      });
    }

    const existingProduct = await prisma.product.findUnique({
      where: {
        id: productId,
      },
    });

    if (!existingProduct) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    await prisma.product.delete({
      where: {
        id: productId,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};