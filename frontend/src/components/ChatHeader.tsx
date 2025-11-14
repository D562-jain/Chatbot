import { Button } from "@/components/ui/button";
import { Trash2, Settings } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface ChatHeaderProps {
  onClear: () => void;
  backendUrl: string;
  onBackendUrlChange: (url: string) => void;
}

const ChatHeader = ({ onClear, backendUrl, onBackendUrlChange }: ChatHeaderProps) => {
  return (
    <div className="flex items-center justify-between p-4 bg-gradient-primary text-primary-foreground shadow-md">
      <div>
        <h1 className="text-xl font-bold">AI Chatbot</h1>
        <p className="text-sm text-primary-foreground/80">Powered by Groq API</p>
      </div>
      <div className="flex gap-2">
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="text-primary-foreground hover:bg-primary-foreground/10">
              <Settings className="h-5 w-5" />
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Settings</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="backend-url">Backend URL</Label>
                <Input
                  id="backend-url"
                  value={backendUrl}
                  onChange={(e) => onBackendUrlChange(e.target.value)}
                  placeholder="https://chatbot-bi55.onrender.com"
                />
              </div>
            </div>
          </DialogContent>
        </Dialog>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClear}
          className="text-primary-foreground hover:bg-primary-foreground/10"
        >
          <Trash2 className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
};

export default ChatHeader;
