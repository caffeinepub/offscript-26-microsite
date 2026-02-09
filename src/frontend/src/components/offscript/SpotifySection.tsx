export function SpotifySection() {
  return (
    <div className="pt-4 border-t border-accent/20">
      <h3 className="font-bold text-accent mb-3">🎵 Bonfire Playlist</h3>
      <div className="bg-background/50 rounded p-4 space-y-3">
        <p className="text-sm text-muted-foreground">
          Scan the QR code or click the link to access our curated playlist:
        </p>
        <a
          href="https://open.spotify.com/playlist/YOUR_PLAYLIST_ID"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-accent hover:text-accent/80 underline underline-offset-4 font-medium"
        >
          Open Spotify Playlist →
        </a>
        <div className="flex justify-center pt-2">
          <div className="w-32 h-32 bg-white rounded flex items-center justify-center text-xs text-black">
            QR Code
            <br />
            Placeholder
          </div>
        </div>
      </div>
    </div>
  );
}
