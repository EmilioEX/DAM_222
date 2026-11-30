import {Stack} from 'expo-router';
import {useEffect} from 'react';
import {iniciarBD} from '../database/database';

export default function RootLayout(){
    useEffect(()=>{iniciarBD();},[])
    return (
        
        <Stack>
            <Stack.Screen
                name="(Tabs)"
                options={{headerShown:false}}
            />
            <Stack.Screen
                name="detalle" options={{title:"Detalle del Usuario"}}
            />
            <Stack.Screen
                name="actualiza" options={{title:"Actualizar Usuario"}}
            />
        </Stack>
    );
}