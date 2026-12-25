import ChatWindow from "@/components/chat/ChatWindow";
import Sidebar from "@/components/dashboard/Sidebar";

export default function ChatsPage() {
  return (
    <main className="flex h-dvh flex-col md:flex-row">
      <Sidebar />
      <ChatWindow />
    </main>
  );
}
