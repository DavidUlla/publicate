import { type Category } from "@/data/mockCategories";

type Props = {
  category: Category;
  onClick?: () => void;
};

export function CategoryCard({ category, onClick }: Props) {
  const Icon = category.icon;
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex flex-col items-center justify-center gap-3 rounded-2xl bg-card border border-border p-4 aspect-square shadow-card hover:border-primary hover:shadow-soft transition-all"
    >
      <div className="h-12 w-12 rounded-xl bg-primary-soft flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
        <Icon className="h-6 w-6" />
      </div>
      <span className="text-sm font-medium text-foreground text-center leading-tight">
        {category.name}
      </span>
    </button>
  );
}
