import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";
import type { Article } from "@/lib/articles";

const ArticleCard = ({ article }: { article: Article }) => {
  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div className="aspect-video overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <CardContent className="flex flex-col gap-3 p-5">
        <Badge variant="secondary" className="w-fit text-xs">
          {article.category}
        </Badge>
        <h3 className="font-semibold text-lg leading-tight line-clamp-2">
          {article.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {article.lesson}
        </p>
        <Link to={`/artigo/${article.slug}`} className="mt-auto">
          <Button variant="outline" size="sm" className="w-full gap-2">
            Ler Artigo <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};

export default ArticleCard;
