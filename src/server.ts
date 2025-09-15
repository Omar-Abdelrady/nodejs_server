
import 'reflect-metadata';
import app from './app';
import { container } from 'tsyringe';
import { Environment } from './config/environment';

const port = container.resolve(Environment).get('PORT');

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
