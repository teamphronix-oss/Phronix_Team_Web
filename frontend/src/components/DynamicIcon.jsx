import { Suspense, lazy } from "react";
import {
  BotMessageSquare,
  Clapperboard,
  Code2,
  Film,
  Gauge,
  GitBranch,
  Globe,
  Headphones,
  Layers,
  Package,
  Palette,
  PenTool,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
} from "lucide-react";

// Icons in use today load with the page.
const COMMON = {
  BotMessageSquare,
  Clapperboard,
  Code2,
  Film,
  Gauge,
  GitBranch,
  Globe,
  Headphones,
  Layers,
  Package,
  Palette,
  PenTool,
  Search,
  ShieldCheck,
  Smartphone,
  Star,
};

// Any other icon name typed in the admin panel still works: the full set (which
// is large) is only downloaded when one is needed.
const AnyIcon = lazy(() => import("./AnyIcon"));

// "pen-tool" and "PenTool" are both accepted.
const toIconName = (name) =>
  (name || "").replace(/(^|[-_ ])(\w)/g, (_, __, letter) => letter.toUpperCase());

export default function DynamicIcon({ name, ...props }) {
  const iconName = toIconName(name);
  const Icon = COMMON[iconName];
  if (Icon) return <Icon {...props} />;
  if (!iconName) return <Sparkles {...props} />;

  return (
    <Suspense fallback={<Sparkles {...props} />}>
      <AnyIcon name={iconName} {...props} />
    </Suspense>
  );
}
