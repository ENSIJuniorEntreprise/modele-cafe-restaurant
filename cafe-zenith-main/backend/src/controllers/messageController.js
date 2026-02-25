import Message from '../models/MessageModel.js';

// @desc    Create new message
// @route   POST /api/messages
// @access  Public
export const createMessage = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    const newMessage = new Message({
      name,
      email,
      subject,
      message,
    });

    const createdMessage = await newMessage.save();

    res.status(201).json({ success: true, data: createdMessage });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all messages
// @route   GET /api/messages
// @access  Private/Admin
export const getMessages = async (req, res, next) => {
  try {
    const messages = await Message.find({}).sort({ createdAt: -1 });
    res.json({ success: true, data: messages });
  } catch (error) {
    next(error);
  }
};

// @desc    Update message status (read/unread)
// @route   PUT /api/messages/:id
// @access  Private/Admin
export const updateMessageStatus = async (req, res, next) => {
  try {
    const { isRead } = req.body;
    const message = await Message.findById(req.params.id);

    if (message) {
      message.isRead = isRead;
      const updatedMessage = await message.save();
      res.json({ success: true, data: updatedMessage });
    } else {
      res.status(404);
      throw new Error('Message not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete message
// @route   DELETE /api/messages/:id
// @access  Private/Admin
export const deleteMessage = async (req, res, next) => {
  try {
    const message = await Message.findById(req.params.id);

    if (message) {
      await message.deleteOne();
      res.json({ success: true, message: 'Message removed' });
    } else {
      res.status(404);
      throw new Error('Message not found');
    }
  } catch (error) {
    next(error);
  }
};
