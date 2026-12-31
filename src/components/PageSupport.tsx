"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageSquare } from "lucide-react";
import { mountMessenger } from "../lib/messenger";
import { VideoWidget } from "./VideoWidget";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";

/** Mounted ONLY by Company and For cleaners; unmount always shuts Messenger down. */
export function PageSupport() {
  const [open, setOpen] = useState(false);
  const appId = process.env.NEXT_PUBLIC_INTERCOM_APP_ID?.trim();
  useEffect(() => {
    if (!appId) return;
    return mountMessenger(appId);
  }, [appId]);
  return (
    <>
      <VideoWidget position="left" />
      {!appId && (
        <>
          <button
            type="button"
            className="intercom-placeholder"
            aria-label="Open chat setup placeholder"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
          >
            <MessageSquare size={28} fill="white" strokeWidth={1.5} />
          </button>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="site-dialog">
              <DialogTitle>Chat is not connected yet.</DialogTitle>
              <DialogDescription>
                Add NEXT_PUBLIC_INTERCOM_APP_ID to enable Castiel’s official
                Intercom Messenger. This placeholder does not send messages and
                has no unread count.
              </DialogDescription>
              <Link
                href="/company/contact"
                className="black-button"
                onClick={() => setOpen(false)}
              >
                Contact options
              </Link>
            </DialogContent>
          </Dialog>
        </>
      )}
    </>
  );
}
