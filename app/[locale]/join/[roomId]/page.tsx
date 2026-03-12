import { redirect } from 'next/navigation';

export default function JoinRoomPage({ params }: { params: { locale: string; roomId: string } }) {
  redirect(`/${params.locale}/lobby?room=${encodeURIComponent(params.roomId)}`);
}
