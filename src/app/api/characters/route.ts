import { NextResponse } from 'next/server';
import axios from 'axios';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get('page') || '1'; 

  try {
    const { data } = await axios.get(`${process.env.DRAGONBALL_API_URL}?page=${page}&limit=10`);
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching characters:', error);
    return NextResponse.json({ message: 'Error al obtener la lista' }, { status: 500 });
  }
}