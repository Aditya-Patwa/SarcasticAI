'use client';

import { useChat } from '@ai-sdk/react';
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { SendIcon } from "lucide-react";
import { useState } from 'react';

export default function Home() {
  const [input, setInput] = useState("");
  const { messages, sendMessage } = useChat();

  return (
    <main>
      {/* Header */}
      <header className="w-full flex justify-between items-center gap-2 px-4 md:px-8 py-4">
        <div>
          <h3 className="text-xl font-semibold tracking-tight">
            SarcasticAI
          </h3>
        </div>
        <ModeToggle />
      </header>

      {/* Messages Section */}
      <section className="w-full grid">
        <div className="max-w-3xl w-full justify-self-center px-4 md:px-8 pt-8 pb-40 space-y-6">
          {/* Message Block */}
          {messages.length == 0 && (
            <div className='pt-8'>
              <div>
                <h3 className='text-center text-3xl md:text-5xl font-medium tracking-tight'>
                  Welcome to SarcasticAI
                  <br />
                  <span className='text-muted-foreground'>
                    I make fun of Human
                  </span>
                </h3>
              </div>
            </div>
          )}
          {messages.map(message => (
            <div className="space-y-6" key={message.id}>
              {message.role == "user" ? (
                <div className="w-full flex justify-end">
                  <div className="max-w-md py-2 px-4 rounded-xl bg-foreground text-background border">
                    {message.parts.map((part, i) =>
                      <p key={`${message.id}-part${i}`}>
                        {part.type == "text" ? part.text : ""}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div className="pb-4 border-b border-dashed space-y-2">
                  {message.parts.map((part, i) =>
                    <p key={`${message.id}-part${i}`}>
                      {part.type == "text" ? part.text : ""}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>



      {/* Input */}

      <section className="w-full fixed bottom-0 left-0 grid pb-4 px-4 bg-background">
        <div className="max-w-3xl w-full justify-self-center relative bg-background">
          <Textarea className="resize-none rounded-xl min-h-24 max-h-48" placeholder="Don't try to talk to this AI." value={input} onChange={(e) => setInput(e.target.value)} />

          <Button size={"icon"} className="rounded-xl absolute right-1 bottom-1" disabled={!input} onClick={() => {
            sendMessage({
              text: input
            });
            setInput("")
          }}>
            <SendIcon />
          </Button>
        </div>
      </section>

    </main>
  )
}