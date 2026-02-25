import MenuItem from '../models/MenuModel.js';

// @desc    Get all menu items
// @route   GET /api/menu
// @access  Public
export const getMenuItems = async (req, res, next) => {
  try {
    const pageSize = 10;
    const page = Number(req.query.pageNumber) || 1;

    const keyword = req.query.keyword
      ? {
          name: {
            $regex: req.query.keyword,
            $options: 'i',
          },
        }
      : {};
      
    const category = req.query.category ? { category: req.query.category } : {};

    const count = await MenuItem.countDocuments({ ...keyword, ...category });
    const menuItems = await MenuItem.find({ ...keyword, ...category })
      .limit(pageSize)
      .skip(pageSize * (page - 1));

    res.json({ 
        success: true, 
        data: {
            menuItems, 
            page, 
            pages: Math.ceil(count / pageSize),
            count 
        }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single menu item
// @route   GET /api/menu/:id
// @access  Public
export const getMenuItemById = async (req, res, next) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
      res.json({ success: true, data: menuItem });
    } else {
      res.status(404);
      throw new Error('Menu item not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Create a menu item
// @route   POST /api/menu
// @access  Private/Admin
export const createMenuItem = async (req, res, next) => {
  try {
    const { name, description, price, category, image, isAvailable, isPopular, isChefChoice } = req.body;
    
    // Image handling usually happens via upload middleware which puts file info in req.file.
    // If image url is sent in body (e.g. from cloud storage), use that.
    // If local upload, req.file.path.
    let imagePath = image || 'default-menu.jpg';
    if(req.file) {
        imagePath = req.file.path;
    }

    const menuItem = new MenuItem({
      name,
      description,
      price,
      category,
      image: imagePath,
      isAvailable,
      isPopular,
      isChefChoice,
      user: req.user._id,
    });

    const createdMenuItem = await menuItem.save();
    res.status(201).json({ success: true, data: createdMenuItem });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a menu item
// @route   PUT /api/menu/:id
// @access  Private/Admin
export const updateMenuItem = async (req, res, next) => {
  try {
    const { name, description, price, category, image, isAvailable, isPopular, isChefChoice } = req.body;

    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
      menuItem.name = name || menuItem.name;
      menuItem.description = description || menuItem.description;
      menuItem.price = price || menuItem.price;
      menuItem.category = category || menuItem.category;
      menuItem.isAvailable = isAvailable !== undefined ? isAvailable : menuItem.isAvailable;
      menuItem.isPopular = isPopular !== undefined ? isPopular : menuItem.isPopular;
      menuItem.isChefChoice = isChefChoice !== undefined ? isChefChoice : menuItem.isChefChoice;

      
      if(req.file) {
        menuItem.image = req.file.path;
      } else if (image) {
        menuItem.image = image;
      }

      const updatedMenuItem = await menuItem.save();
      res.json({ success: true, data: updatedMenuItem });
    } else {
      res.status(404);
      throw new Error('Menu item not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a menu item
// @route   DELETE /api/menu/:id
// @access  Private/Admin
export const deleteMenuItem = async (req, res, next) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);

    if (menuItem) {
      await menuItem.deleteOne();
      res.json({ success: true, message: 'Menu item removed' });
    } else {
      res.status(404);
      throw new Error('Menu item not found');
    }
  } catch (error) {
    next(error);
  }
};
