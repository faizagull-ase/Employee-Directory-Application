const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// Fake login: any email with password "password123" succeeds and gets a fake JWT.
server.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  if (email && password === 'password123') {
    const b64 = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
    const token = `${b64({ alg: 'HS256', typ: 'JWT' })}.${b64({ sub: email, exp: Math.floor(Date.now() / 1000) + 3600 })}.fakesignature`;
    return res.json({ token });
  }
  res.status(401).json({ message: 'Invalid credentials' });
});

server.use(router);
server.listen(3000, () => console.log('Mock API running on http://localhost:3000'));
