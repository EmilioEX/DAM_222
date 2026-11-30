import * as SQLite from 'expo-sqlite';

export const db=SQLite.openDatabaseSync('usuarios.db');

export const iniciarBD=async()=>{
    await db.execAsync(`
        create table if not exists usuarios(
            id integer primary key autoincrement,
            nombre text not null,
            edad integer not null
        );
    `);
};