import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import personaRoutes from './routes/persona.route';
import authRoutes from './routes/auth.route';
import morgan from 'morgan';
import { requireAuth } from './middlewares/auth.middleware';
import { swaggerSpec } from './config/swagger';
import swaggerUi from 'swagger-ui-express';

const app = express();
app.use(morgan('dev'));
app.use(express.json());
const prefix = '/api/v1';

//RUTA SWAGGER
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

//RUTAS PUBLICAS
app.use(`${prefix}/auth`, authRoutes);

//RUTAS PROTEGIDAS
app.use(`${prefix}/personas`, requireAuth, personaRoutes);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
