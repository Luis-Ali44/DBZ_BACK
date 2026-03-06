import { NextResponse } from 'next/server';
import axios from 'axios';

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  try {
    const { data } = await axios.get(`${process.env.DRAGONBALL_API_URL}/${id}`);
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching character:', error);
    return NextResponse.json({ message: 'Personaje no encontrado' }, { status: 404 });
  }
}

