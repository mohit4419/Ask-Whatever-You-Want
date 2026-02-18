import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data.json');

export interface Message {
    id: string;
    recipientId: string;
    content: string;
    createdAt: string;
}

export interface User {
    id: string;
    username: string;
}

interface DB {
    messages: Message[];
    users: User[];
}

const initialDB: DB = {
    messages: [],
    users: [],
};

if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify(initialDB));
}

export function getDB(): DB {
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
}

export function saveDB(db: DB) {
    fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}
