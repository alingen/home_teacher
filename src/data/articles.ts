// トップページ「お役立ち記事」セクション、および各記事ページの一覧に使う記事メタ情報。
// 記事本文は src/pages/articles/*.astro に直接記述しています。
// 新しい記事を追加したら、ここにも1件追加してください。
export interface ArticleMeta {
  slug: string;
  title: string;
  excerpt: string;
  publishDate: string;
}

export const articles: ArticleMeta[] = [
  {
    slug: "how-to-choose-home-teacher-fukuoka",
    title: "福岡市で個人契約の家庭教師を選ぶには｜センターとの違いと確認点",
    excerpt: "個人契約と家庭教師センターの違い、料金の比べ方、支払い・振替・解約など契約前に確認したい条件を解説します。",
    publishDate: "2026-08-27",
  },
  {
    slug: "home-teacher-fees-fukuoka",
    title: "福岡市の家庭教師料金｜中学生の月額例と授業時間の選び方",
    excerpt: "中学生が月4回利用する場合の税込授業料と交通費、科目数に合わせた時間・回数の選び方、兄弟同時指導の条件を紹介します。",
    publishDate: "2026-08-28",
  },
  {
    slug: "junior-high-math-start-over",
    title: "中学生が数学を苦手になったら、どこまで戻って勉強する？",
    excerpt: "つまずきの本当の原因を見つけ、どの単元まで戻って復習すればよいかを解説します。",
    publishDate: "2026-08-28",
  },
  {
    slug: "junior-high-english-reading-word-order",
    title: "中学英語の英文が読めないときは語順から見直そう",
    excerpt: "学校のテキストで読み方を確かめ、スラッシュリーディングで意味のまとまりを前から捉える練習を紹介します。",
    publishDate: "2026-10-04",
  },
  {
    slug: "junior-high-test-prep-high-school-exam",
    title: "中学生の定期テスト対策と高校受験の進め方｜福岡市の家庭教師",
    excerpt: "定期テスト2週間前からの計画、提出物・ワークの周回と解き直し、内申点を意識した高校受験対策の進め方を紹介します。",
    publishDate: "2026-12-03",
  },
];
