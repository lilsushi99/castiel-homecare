"use client";
import { useState } from "react";
import { X, Play } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "./ui/dialog";
import { LocalVideo } from "./LocalVideo";
export function VideoWidget({
  position = "right",
}: {
  position?: "left" | "right";
}) {
  const [dismissed, setDismissed] = useState(false);
  const [open, setOpen] = useState(false);
  if (dismissed) return null;
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <aside
        className={`video-widget video-widget-${position}`}
        aria-label="Intro video preview"
      >
        <button
          type="button"
          className="video-widget-dismiss"
          aria-label="Dismiss intro video"
          onClick={() => setDismissed(true)}
        >
          <X size={16} />
        </button>
        <DialogTrigger asChild>
          <button
            type="button"
            className="video-widget-trigger"
            aria-label="Expand intro video"
          >
            {!open && (
              <LocalVideo
                name="intro"
                label="Castiel introduction preview"
                compact
              />
            )}
            <span className="video-widget-copy">
              <span>
                <Play size={18} fill="currentColor" /> Intro video
              </span>
              <strong>See how Castiel works</strong>
              <small>And learn more</small>
            </span>
          </button>
        </DialogTrigger>
      </aside>
      <DialogContent className="site-dialog video-dialog">
        <DialogTitle>See how Castiel works</DialogTitle>
        <DialogDescription>
          Sample video player. Sound is off until you turn it on.
        </DialogDescription>
        <LocalVideo name="intro" label="Castiel introduction" />
      </DialogContent>
    </Dialog>
  );
}
