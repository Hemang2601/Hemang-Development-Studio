import {
  Code2,
  Globe,
  AppWindow,
  Smartphone,
  Sparkles,
  Layers,
  Palette,
  ShoppingBag,
  Server,
  Workflow,
  HeartPulse,
  GraduationCap,
  ShoppingCart,
  Landmark,
  Building2,
  Factory,
  Rocket,
  Briefcase,
  Sliders,
  Cpu,
  ShieldCheck,
  MessageSquareCode,
  Headphones,
  Handshake,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";
import type { IndustrySolution } from "@/data/solutions";
import type { WhyChooseItem } from "@/data/company";

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  const icons = {
    Code2,
    Globe,
    AppWindow,
    Smartphone,
    Sparkles,
    Layers,
    Palette,
    ShoppingBag,
    Server,
    Workflow,
  };
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}

export function IndustryIcon({
  name,
  className = "h-5 w-5",
}: {
  name: IndustrySolution["iconName"];
  className?: string;
}) {
  const icons = {
    HeartPulse,
    GraduationCap,
    ShoppingCart,
    Landmark,
    Building2,
    Factory,
    Rocket,
    Briefcase,
  };
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}

export function PillarIcon({
  name,
  className = "h-5 w-5",
}: {
  name: WhyChooseItem["iconName"];
  className?: string;
}) {
  const icons = {
    Sliders,
    Cpu,
    ShieldCheck,
    Layers,
    MessageSquareCode,
    Sparkles,
    Headphones,
    Handshake,
  };
  const Icon = icons[name];
  return <Icon className={className} aria-hidden="true" />;
}
