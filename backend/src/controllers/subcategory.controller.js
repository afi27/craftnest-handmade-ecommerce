import prisma from "../config/prisma.js";
import slugify from "../utils/slugify.js";

export const getSubcategories = async (req, res, next) => {
  try {
    const subcategories = await prisma.subcategory.findMany({
      orderBy: {
        name: "asc",
      },
      include: {
        category: true,
        _count: {
          select: {
            products: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      message: "Subcategories fetched successfully.",
      data: subcategories,
    });
  } catch (error) {
    next(error);
  }
};

export const getSubcategoriesByCategory = async (req, res, next) => {
  try {
    const categoryId = Number(req.params.categoryId);

    if (!categoryId) {
      return res.status(400).json({
        success: false,
        message: "Valid category ID is required.",
      });
    }

    const subcategories = await prisma.subcategory.findMany({
      where: {
        categoryId,
      },
      orderBy: {
        name: "asc",
      },
    });

    return res.status(200).json({
      success: true,
      message: "Category subcategories fetched successfully.",
      data: subcategories,
    });
  } catch (error) {
    next(error);
  }
};

export const createSubcategory = async (req, res, next) => {
  try {
    const { name, categoryId } = req.body;

    if (!name || !categoryId) {
      return res.status(400).json({
        success: false,
        message: "Subcategory name and category ID are required.",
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
        message: "Parent category not found.",
      });
    }

    const slug = slugify(`${category.name}-${name}`);

    const existingSubcategory = await prisma.subcategory.findUnique({
      where: {
        slug,
      },
    });

    if (existingSubcategory) {
      return res.status(409).json({
        success: false,
        message: "Subcategory with this name already exists in this category.",
      });
    }

    const subcategory = await prisma.subcategory.create({
      data: {
        name: name.trim(),
        slug,
        categoryId: Number(categoryId),
      },
      include: {
        category: true,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Subcategory created successfully.",
      data: subcategory,
    });
  } catch (error) {
    next(error);
  }
};

export const updateSubcategory = async (req, res, next) => {
  try {
    const subcategoryId = Number(req.params.id);
    const { name, categoryId } = req.body;

    if (!subcategoryId) {
      return res.status(400).json({
        success: false,
        message: "Valid subcategory ID is required.",
      });
    }

    const existingSubcategory = await prisma.subcategory.findUnique({
      where: {
        id: subcategoryId,
      },
      include: {
        category: true,
      },
    });

    if (!existingSubcategory) {
      return res.status(404).json({
        success: false,
        message: "Subcategory not found.",
      });
    }

    let finalCategoryId = existingSubcategory.categoryId;
    let finalCategoryName = existingSubcategory.category.name;

    if (categoryId) {
      const category = await prisma.category.findUnique({
        where: {
          id: Number(categoryId),
        },
      });

      if (!category) {
        return res.status(404).json({
          success: false,
          message: "Parent category not found.",
        });
      }

      finalCategoryId = Number(categoryId);
      finalCategoryName = category.name;
    }

    const finalName = name?.trim() || existingSubcategory.name;
    const updatedSlug = slugify(`${finalCategoryName}-${finalName}`);

    if (updatedSlug !== existingSubcategory.slug) {
      const duplicateSubcategory = await prisma.subcategory.findUnique({
        where: {
          slug: updatedSlug,
        },
      });

      if (duplicateSubcategory) {
        return res.status(409).json({
          success: false,
          message: "Another subcategory with this name already exists.",
        });
      }
    }

    const subcategory = await prisma.subcategory.update({
      where: {
        id: subcategoryId,
      },
      data: {
        name: finalName,
        slug: updatedSlug,
        categoryId: finalCategoryId,
      },
      include: {
        category: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Subcategory updated successfully.",
      data: subcategory,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteSubcategory = async (req, res, next) => {
  try {
    const subcategoryId = Number(req.params.id);

    if (!subcategoryId) {
      return res.status(400).json({
        success: false,
        message: "Valid subcategory ID is required.",
      });
    }

    const existingSubcategory = await prisma.subcategory.findUnique({
      where: {
        id: subcategoryId,
      },
    });

    if (!existingSubcategory) {
      return res.status(404).json({
        success: false,
        message: "Subcategory not found.",
      });
    }

    await prisma.subcategory.delete({
      where: {
        id: subcategoryId,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Subcategory deleted successfully.",
    });
  } catch (error) {
    next(error);
  }
};