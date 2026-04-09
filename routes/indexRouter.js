const { Router } = require('express');

const indexRouter = Router();

const messages = [
  {
    text: 'Hi there!',
    user: 'Amando',
    added: new Date(),
  },
  {
    text: 'Hello World!',
    user: 'Charles',
    added: new Date(),
  },
  {
    text: 'Hell nah!',
    user: 'Asteroid Destroyer',
    added: new Date(),
  },
];

indexRouter.get('/', (req, res) => {
  res.render('index', { title: 'Mini Message Board', messages });
});

indexRouter.get('/new', (req, res) => {
  res.render('form', { title: 'New Message' });
});

indexRouter.post('/new', (req, res) => {
  const { messageText, messageUser } = req.body;

  messages.push({
    text: messageText,
    user: messageUser,
    added: new Date(),
  });

  res.redirect('/');
});

indexRouter.get('/messages/:id', (req, res) => {
  const messageId = Number(req.params.id);
  const message = messages[messageId];

  if (!message) {
    return res.status(404).send('Message not found');
  }

  return res.render('message', {
    title: `Message from ${message.user}`,
    message,
  });
});

module.exports = indexRouter;
