import { fastify } from 'fastify';
import { DatabaseMemory } from './database-memory.js';
import { log } from 'node:console';

const server = fastify();
const database = new DatabaseMemory();

server.post('/produto', (request, reply) => {

    const {name, price} = request.body;
    console.log(body);

    database.create({
        name,
        price,
    });

    return reply.status(201).send();
})

server.get('/produto', () => {
    return "Hello sellex"; 
})

server.put('/produto/:id', () => {
    return "Hello node"; 
})

server.delete('/produto/:id', () => {
    return "Hello node"; 
})

server.listen({
    port: 3333,
})