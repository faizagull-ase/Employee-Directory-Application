const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');   // used only to read and write db.json
const middlewares = jsonServer.defaults();     // CORS, request logging, no-cache

server.use(middlewares);
server.use(jsonServer.bodyParser);

const employees = () => router.db.get('employees');

// GET /employees : the whole list, or filtered with ?department=QA and/or ?email=a@b.com
server.get('/employees', (req, res) => {
  let list = employees().value();
  if (req.query.department) {
    list = list.filter(e => e.department === req.query.department);
  }
  if (req.query.email) {
    list = list.filter(e => e.email.toLowerCase() === String(req.query.email).toLowerCase());
  }
  res.json(list);
});

// GET /employees/:id : one employee, or 404
server.get('/employees/:id', (req, res) => {
  const employee = employees().find({ id: Number(req.params.id) }).value();
  if (!employee) {
    return res.status(404).json({ message: 'Employee not found' });
  }
  res.json(employee);
});

// DELETE /employees/:id : remove it from db.json, or 404
server.delete('/employees/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!employees().find({ id }).value()) {
    return res.status(404).json({ message: 'Employee not found' });
  }
  employees().remove({ id }).write();
  res.status(204).end();
});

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

server.listen(3000, () => console.log('Mock API running on http://localhost:3000'));
