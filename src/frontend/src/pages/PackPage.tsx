import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useLocalStorageState } from '@/hooks/useLocalStorageState';
import { X } from 'lucide-react';

export function PackPage() {
  const [checkedItems, setCheckedItems] = useLocalStorageState<Record<string, boolean>>(
    'offscript-pack-checklist',
    {}
  );

  const packItems = [
    'Casual fits',
    'Theme Night outfit',
    'Sneakers',
    'Sunglasses',
    'Sunscreen',
    'Chargers',
    'Emotional Stability',
  ];

  const dontNeedItems = [
    'Office politics',
    'Deadlines',
    'Excel sheets',
  ];

  const toggleItem = (item: string) => {
    setCheckedItems((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };

  return (
    <div className="min-h-screen bg-background pt-20 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-display font-black text-accent mb-4 text-center">
            Pack Smart.
          </h1>
          <p className="text-xl text-center text-muted-foreground mb-12">
            Not Your Entire Wardrobe.
          </p>

          <div className="bg-card/50 backdrop-blur-sm border border-accent/20 rounded-lg p-6 md:p-8 mb-8">
            <h2 className="text-2xl font-bold text-accent mb-6">What to Pack:</h2>
            <div className="space-y-4">
              {packItems.map((item) => (
                <div key={item} className="flex items-center space-x-3">
                  <Checkbox
                    id={item}
                    checked={checkedItems[item] || false}
                    onCheckedChange={() => toggleItem(item)}
                    className="border-accent data-[state=checked]:bg-accent data-[state=checked]:text-black"
                  />
                  <Label
                    htmlFor={item}
                    className={`text-lg cursor-pointer ${
                      checkedItems[item] ? 'line-through text-muted-foreground' : 'text-foreground'
                    }`}
                  >
                    {item}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-destructive/10 border border-destructive/30 rounded-lg p-6 md:p-8">
            <h2 className="text-2xl font-bold text-destructive mb-6">Things You Don't Need:</h2>
            <div className="space-y-3">
              {dontNeedItems.map((item) => (
                <div key={item} className="flex items-center space-x-3">
                  <X className="h-5 w-5 text-destructive" />
                  <span className="text-lg text-foreground line-through">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
