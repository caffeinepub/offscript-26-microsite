import { ReactionCounter } from '@/components/offscript/ReactionCounter';
import { ConfettiBurst } from '@/components/offscript/ConfettiBurst';
import { SpotifySection } from '@/components/offscript/SpotifySection';
import { ConfessionWall } from '@/components/offscript/ConfessionWall';
import { Button } from '@/components/ui/button';
import { useVoteDay1Overpack, useReactDay1, useVoteDay2Roaster, useReactDay2 } from '@/hooks/useQueries';
import { useState } from 'react';

export function ItineraryPage() {
  const [hasVotedOverpack, setHasVotedOverpack] = useState(false);
  const [hasVotedRoaster, setHasVotedRoaster] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  const voteOverpackMutation = useVoteDay1Overpack();
  const voteRoasterMutation = useVoteDay2Roaster();

  const handleOverpackVote = async () => {
    if (hasVotedOverpack) return;
    await voteOverpackMutation.mutateAsync();
    setHasVotedOverpack(true);
  };

  const handleRoasterVote = async () => {
    if (hasVotedRoaster) return;
    await voteRoasterMutation.mutateAsync();
    setHasVotedRoaster(true);
  };

  const handlePredictWinner = () => {
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 3000);
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-display font-black text-accent mb-12 text-center">
            The Master Itinerary
          </h1>

          <div className="space-y-8">
            {/* Day 1 */}
            <div className="bg-card/50 backdrop-blur-sm border border-accent/20 rounded-lg p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🔥</span>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-accent">DAY 1 – 26.02.2026</h2>
                  <p className="text-lg text-muted-foreground">"Departure from the Script"</p>
                </div>
              </div>

              <div className="space-y-4 text-foreground/90">
                <div>
                  <h3 className="font-bold text-accent mb-2">Morning:</h3>
                  <p>🚌 Departure from Delhi/Noida</p>
                  <p className="text-sm text-muted-foreground">Coffee level: Critical</p>
                  <p className="text-sm text-muted-foreground">Excitement level: Delusional</p>
                </div>

                <div>
                  <h3 className="font-bold text-accent mb-2">On The Bus:</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Playlist Wars</li>
                    <li>"Who's Most Likely To…"</li>
                    <li>Emergency gossip download</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-accent mb-2">Evening:</h3>
                  <p>Check-in + Chill</p>
                  <p>Icebreaker: "Tell Us Something HR Shouldn't Know"</p>
                </div>

                <div>
                  <h3 className="font-bold text-accent mb-2">Night:</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Welcome Circle</li>
                    <li>Theme Reveal</li>
                    <li>Jungle Orientation</li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-accent/20">
                  <Button
                    onClick={handleOverpackVote}
                    disabled={hasVotedOverpack || voteOverpackMutation.isPending}
                    className="bg-accent hover:bg-accent/90 text-black font-bold mb-4"
                  >
                    {hasVotedOverpack ? '✓ Voted!' : "Who's already overpacked?"}
                  </Button>
                  {hasVotedOverpack && (
                    <p className="text-sm text-muted-foreground">Thanks for voting!</p>
                  )}
                </div>

                <ReactionCounter day={1} />
              </div>
            </div>

            {/* Day 2 */}
            <div className="bg-card/50 backdrop-blur-sm border border-accent/20 rounded-lg p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🌿</span>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-accent">DAY 2 – 27.02.2026</h2>
                  <p className="text-lg text-muted-foreground">"Wild Ideas. Wilder Humans."</p>
                </div>
              </div>

              <div className="space-y-4 text-foreground/90">
                <div>
                  <h3 className="font-bold text-accent mb-2">Morning:</h3>
                  <p>Sunrise Safari (Yes, actual wildlife.)</p>
                  <p className="text-sm text-accent">Rule: Spot a tiger = instant legend status</p>
                </div>

                <div>
                  <h3 className="font-bold text-accent mb-2">Mid-Morning:</h3>
                  <p>Breakfast + Debrief</p>
                  <p>"The Strategy Doesn't Sleep" Session</p>
                </div>

                <div>
                  <h3 className="font-bold text-accent mb-2">Afternoon:</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Team Challenges</li>
                    <li>Mind Games</li>
                    <li>Creative War Rooms</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-accent mb-2">Evening:</h3>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Pool Chill</li>
                    <li>Content Capture</li>
                    <li>Reels. Memes. Evidence.</li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-bold text-accent mb-2">Night:</h3>
                  <p>🔥 Bonfire Night</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Open Mic</li>
                    <li>Roast Session</li>
                    <li>Dance like Monday doesn't exist</li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-accent/20">
                  <Button
                    onClick={handleRoasterVote}
                    disabled={hasVotedRoaster || voteRoasterMutation.isPending}
                    className="bg-accent hover:bg-accent/90 text-black font-bold mb-4"
                  >
                    {hasVotedRoaster ? '✓ Voted!' : 'Vote for Best Roaster'}
                  </Button>
                  {hasVotedRoaster && (
                    <p className="text-sm text-muted-foreground">Your vote has been recorded!</p>
                  )}
                </div>

                <SpotifySection />

                <ReactionCounter day={2} />
              </div>
            </div>

            {/* Day 3 */}
            <div className="bg-card/50 backdrop-blur-sm border border-accent/20 rounded-lg p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🏆</span>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-accent">DAY 3 – 28.02.2026</h2>
                  <p className="text-lg text-muted-foreground">"Glory, Chaos & The Awards"</p>
                </div>
              </div>

              <div className="space-y-4 text-foreground/90">
                <div>
                  <h3 className="font-bold text-accent mb-2">Morning:</h3>
                  <p>Wellness Session (Because balance)</p>
                  <p className="text-sm text-muted-foreground">Stretch. Breathe. Regret nothing.</p>
                </div>

                <div>
                  <h3 className="font-bold text-accent mb-2">Midday:</h3>
                  <p>The OffScript Games Finale</p>
                </div>

                <div>
                  <h3 className="font-bold text-accent mb-2">Afternoon:</h3>
                  <p>Free Time</p>
                  <p className="text-sm text-muted-foreground">Naps. Gossip. Pool Diplomacy.</p>
                </div>

                <div>
                  <h3 className="font-bold text-accent mb-2">Evening:</h3>
                  <p className="text-xl font-bold text-accent mb-2">🏆 The OffScript Awards</p>
                  <p className="text-sm text-muted-foreground mb-2">Crystal Plaques. Dramatic Music. Overacting encouraged.</p>
                  <div className="bg-background/50 rounded p-4 space-y-2">
                    <p className="font-semibold text-accent">Award Categories:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>Best Debut</li>
                      <li>Best in Class</li>
                      <li>Best Counsellor</li>
                      <li>80:120 Work-Life Harmony</li>
                      <li>Target Crusher</li>
                      <li>Consistency Legend</li>
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-accent/20 relative">
                  <Button
                    onClick={handlePredictWinner}
                    className="bg-accent hover:bg-accent/90 text-black font-bold"
                  >
                    🎯 Tap to Predict Winner
                  </Button>
                  {showConfetti && <ConfettiBurst />}
                </div>
              </div>
            </div>

            {/* Day 4 */}
            <div className="bg-card/50 backdrop-blur-sm border border-accent/20 rounded-lg p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">🌄</span>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-accent">DAY 4 – 01.03.2026</h2>
                  <p className="text-lg text-muted-foreground">"Return to Reality (Unfortunately)"</p>
                </div>
              </div>

              <div className="space-y-4 text-foreground/90">
                <ul className="list-disc list-inside space-y-2">
                  <li>Breakfast</li>
                  <li>Closing Circle</li>
                  <li>"One Word for This Trip" Wall</li>
                  <li>Departure</li>
                </ul>

                <div className="pt-4 border-t border-accent/20 text-center">
                  <p className="text-lg italic text-accent">
                    We came as a team.
                  </p>
                  <p className="text-lg italic text-accent">
                    We leave as a slightly louder, stronger, dangerously bonded tribe.
                  </p>
                </div>
              </div>
            </div>

            {/* Confession Wall */}
            <div className="mt-12">
              <ConfessionWall />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
