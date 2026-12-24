import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import content from '@/data/content.json';
import { findRoom } from '@/content/rooms';
import { RoomPage, roomMetadata } from '@/components/hotel/room-page';

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return content.rooms.map(({ slug }) => ({ slug }));
}

async function getRoom(params: PageProps['params']) {
  const { slug } = await params;
  return findRoom(slug, 'ru');
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const room = await getRoom(params);
  return room ? roomMetadata(room) : {};
}

export default async function Page({ params }: PageProps) {
  const room = await getRoom(params);
  if (!room) notFound();
  return <RoomPage room={room} />;
}
