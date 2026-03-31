import { Group, Badge, ScrollArea } from "@mantine/core";
import type { Category } from "@/types";
import './CategoryFilter.scss';

interface Props {
  categories: Category[];
  active: string | null;
  onChange: (slug: string | null) => void;
}

export function CategoryFilter({ categories, active, onChange }: Props) {
  return (
    <ScrollArea type="never">
      <Group gap="xs" wrap="nowrap" className="wrapper">
        <Badge
          variant={active === null ? "filled" : "light"}
          color="dark"
          className="pill"
          onClick={() => onChange(null)}
          size="lg"
        >
          All Posts
        </Badge>
        {categories.map((cat) => (
          <Badge
            key={cat.id}
            variant={active === cat.slug ? "filled" : "light"}
            color={cat.color}
            className="pill"
            onClick={() => onChange(cat.slug)}
            size="lg"
          >
            {cat.name}
            <span className="count">{cat.postCount}</span>
          </Badge>
        ))}
      </Group>
    </ScrollArea>
  );
}
