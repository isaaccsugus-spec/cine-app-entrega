'use server';

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function saveComment(formData) {
    // DATOS DE HTML

    const content = formData.get('content');
    const movieId = formData.get('movieId');

    //validacion

    if (!content || !movieId) {
        return
    }

    /// GUARDAR EN LA BASE DE DATOS

    await prisma.comment.create({
        data:{
            content: content,
            movieId: parseInt(movieId)
        }
    })


revalidatePath(`/movie/${movieId}`)     
console.log('Comentario guardado correctamente'); 
  }