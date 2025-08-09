import { serve } from '@hono/node-server';
import { z } from 'zod';
import { OpenAPIHono, createRoute } from '@hono/zod-openapi';
import { apiReference } from '@scalar/hono-api-reference';

const app = new OpenAPIHono();

const helloSchema = z.object({
  name: z.string().min(1).describe('Name to greet')
});

const userSchema = z.object({
  id: z.number().describe('User ID'),
  name: z.string().min(1).describe('User name'),
  email: z.string().email().describe('User email address'),
  createdAt: z.string().datetime().describe('Creation timestamp')
});

const createUserSchema = z.object({
  name: z.string().min(1).describe('User name'),
  email: z.string().email().describe('User email address')
});

// Hello endpoint
app.openapi(
  createRoute({
    method: 'get',
    path: '/hello',
    tags: ['Greeting'],
    summary: 'Get a greeting message',
    request: {
      query: helloSchema
    },
    responses: {
      200: {
        description: 'A greeting message',
        content: {
          'application/json': {
            schema: z.object({ message: z.string() })
          }
        }
      }
    }
  }),
  (c) => {
    const { name } = c.req.valid('query');
    return c.json({ message: `Hello, ${name}!` });
  }
);

// Get users endpoint
app.openapi(
  createRoute({
    method: 'get',
    path: '/users',
    tags: ['Users'],
    summary: 'Get all users',
    responses: {
      200: {
        description: 'List of users',
        content: {
          'application/json': {
            schema: z.object({
              users: z.array(userSchema),
              total: z.number()
            })
          }
        }
      }
    }
  }),
  (c) => {
    return c.json({
      users: [
        {
          id: 1,
          name: 'John Doe',
          email: 'john@example.com',
          createdAt: new Date().toISOString()
        }
      ],
      total: 1
    });
  }
);

// Create user endpoint
app.openapi(
  createRoute({
    method: 'post',
    path: '/users',
    tags: ['Users'],
    summary: 'Create a new user',
    request: {
      body: {
        content: {
          'application/json': {
            schema: createUserSchema
          }
        }
      }
    },
    responses: {
      201: {
        description: 'User created successfully',
        content: {
          'application/json': {
            schema: userSchema
          }
        }
      }
    }
  }),
  (c) => {
    const userData = c.req.valid('json');
    const newUser = {
      id: Math.floor(Math.random() * 1000),
      ...userData,
      createdAt: new Date().toISOString()
    };
    return c.json(newUser, 201);
  }
);

// Serve OpenAPI JSON
app.get('/openapi.json', (c) => c.json(app.getOpenAPIDocument({
  openapi: '3.0.0',
  info: { 
    title: 'Codex API', 
    version: '1.0.0',
    description: 'A powerful API built with Hono and TypeScript'
  },
})));

// Serve API reference UI
app.get('/docs', apiReference({
  url: '/openapi.json',
  theme: 'deepSpace', // Modern dark theme similar to popular docs
  pageTitle: 'Codex Documentation',
  customCss: `
    :root {
      --scalar-color-1: #2d3748;
      --scalar-color-2: #4a5568;
      --scalar-color-3: #718096;
      --scalar-color-accent: #3182ce;
      --scalar-background-1: #1a202c;
      --scalar-background-2: #2d3748;
      --scalar-background-3: #4a5568;
      --scalar-border-color: #4a5568;
    }
    
    .scalar-app {
      --scalar-font: 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif;
    }
    
    .scalar-api-reference__header {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    
    .scalar-api-reference__header h1 {
      font-weight: 700;
      font-size: 2.5rem;
      background: linear-gradient(135deg, #ffffff, #e2e8f0);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  `
}));

const port = Number(process.env.PORT) || 3000;
serve({
  fetch: app.fetch,
  port,
}, () => {
  console.log(`Codex server running at http://localhost:${port}`);
  console.log(`Codex documentation at http://localhost:${port}/docs`);
});
