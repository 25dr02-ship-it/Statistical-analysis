window.APP_DATA = {
  tree: {
    "q_goal": {
      "text": "データを使って何をしたいですか？",
      "options": [
        { "label": "グループ間の差を比べたい", "next": "q_comparison_type" },
        { "label": "2つのデータが連動しているか（関連）を見たい", "next": "q_correlation_type" },
        { "label": "ある結果を別のデータから予測したい", "next": "q_prediction_type" },
        { "label": "イベント（死亡や再発など）までの時間を比べたい", "next": "res_survival" }
      ]
    },
    "q_comparison_type": {
      "text": "比べたい結果はどのようなデータですか？",
      "options": [
        { "label": "点数、身長、血圧などの数値（どこまでも続く値）", "next": "q_group_count", "illustration": "continuous" },
        { "label": "はい/いいえ、A型/B型/O型などのカテゴリ", "next": "res_chi_square", "illustration": "categorical" }
      ]
    },
    "q_group_count": {
      "text": "いくつのグループを比べますか？",
      "options": [
        { "label": "2つのグループ", "next": "q_related_2groups" },
        { "label": "3つ以上のグループ", "next": "q_related_3groups" }
      ]
    },
    "q_related_2groups": {
      "text": "グループの関係はどのようになっていますか？",
      "options": [
        { "label": "別々の人たち（薬Aグループと薬Bグループなど）", "next": "q_distribution_2_unpaired" },
        { "label": "同じ人を繰り返し測定（内服前と内服後など）", "next": "q_distribution_2_paired" }
      ]
    },
    "q_related_3groups": {
      "text": "グループの関係はどのようになっていますか？",
      "options": [
        { "label": "別々の人たち（A組とB組とC組など）", "next": "q_distribution_3_unpaired" },
        { "label": "同じ人を繰り返し測定（1ヶ月後、2ヶ月後、3ヶ月後など）", "next": "q_distribution_3_paired" }
      ]
    },
    "q_distribution_2_unpaired": {
      "text": "データのバラツキ具合はどうですか？",
      "options": [
        { "label": "平均で比べてよさそう（極端な偏りがない）", "next": "res_t_unpaired", "illustration": "normal_dist" },
        { "label": "偏りが大きい、または順位のデータ", "next": "res_mann_whitney", "illustration": "skewed_dist" },
        { "label": "わからない", "next": "res_t_unpaired_or_mann_whitney" }
      ]
    },
    "q_distribution_2_paired": {
      "text": "データのバラツキ具合はどうですか？",
      "options": [
        { "label": "平均で比べてよさそう（極端な偏りがない）", "next": "res_t_paired", "illustration": "normal_dist" },
        { "label": "偏りが大きい、または順位のデータ", "next": "res_wilcoxon", "illustration": "skewed_dist" },
        { "label": "わからない", "next": "res_t_paired_or_wilcoxon" }
      ]
    },
    "q_distribution_3_unpaired": {
      "text": "データのバラツキ具合はどうですか？",
      "options": [
        { "label": "平均で比べてよさそう（極端な偏りがない）", "next": "res_anova_one_way", "illustration": "normal_dist" },
        { "label": "偏りが大きい、または順位のデータ", "next": "res_kruskal_wallis", "illustration": "skewed_dist" },
        { "label": "わからない", "next": "res_anova_or_kruskal" }
      ]
    },
    "q_distribution_3_paired": {
      "text": "データのバラツキ具合はどうですか？",
      "options": [
        { "label": "平均で比べてよさそう（極端な偏りがない）", "next": "res_anova_repeated", "illustration": "normal_dist" },
        { "label": "偏りが大きい、または順位のデータ", "next": "res_friedman", "illustration": "skewed_dist" },
        { "label": "わからない", "next": "res_anova_rep_or_friedman" }
      ]
    },
    "q_correlation_type": {
      "text": "どちらのデータにも極端な偏りはないですか？",
      "options": [
        { "label": "はい（両方とも極端な偏りはない数式データ）", "next": "res_pearson", "illustration": "scatter_normal" },
        { "label": "いいえ（偏りが大きい、または順位のデータ）", "next": "res_spearman", "illustration": "scatter_skewed" },
        { "label": "わからない", "next": "res_correlation_unknown" }
      ]
    },
    "q_prediction_type": {
      "text": "予測したい結果はどのようなデータですか？",
      "options": [
        { "label": "点数や血圧などの数値（どこまでも続く値）", "next": "res_regression", "illustration": "continuous" },
        { "label": "「はい/いいえ」や「合格/不合格」などの2択", "next": "res_logistic", "illustration": "binary" }
      ]
    }
  },

  results: {
    "res_t_unpaired": {
      "name": "対応のない t 検定",
      "reason": "別々の 2 グループの数値データを比べたいからです",
      "usage": "2つのグループの平均値を比べたいときに使います。",
      "note": "データの偏りが大きい場合は別の手法が向くことがあります。",
      "alternatives": ["Mann-Whitney U 検定"]
    },
    "res_mann_whitney": {
      "name": "Mann-Whitney U 検定",
      "reason": "別々の 2 グループの順位または偏りの大きい数値を比べたいからです",
      "usage": "2つのグループの中央値や順位を比べたいときに使います。",
      "note": "t検定の条件を満たさない場合や、サンプル数が少ない場合に重宝します。",
      "alternatives": []
    },
    "res_t_unpaired_or_mann_whitney": {
      "name": "対応のない t 検定 または Mann-Whitney U 検定",
      "reason": "別々の 2 グループの数値を比べる必要があるからです",
      "usage": "データが偏っていなければ t 検定を、偏っていれば U 検定を使います。",
      "note": "最終的な判断は、実際のデータ分布を確認してから行ってください。",
      "alternatives": []
    },
    "res_t_paired": {
      "name": "対応のある t 検定",
      "reason": "同じ人の前後の数値（変化）を比べたいからです",
      "usage": "投薬前後の血圧など、同一対象の2回の測定値を比べる場合に使います。",
      "note": "変化量の偏りが大きい場合は別の手法が向くことがあります。",
      "alternatives": ["Wilcoxon 符号付順位検定"]
    },
    "res_wilcoxon": {
      "name": "Wilcoxon 符号付順位検定",
      "reason": "同じ人の前後の順位や偏りの大きい数値を比べたいからです",
      "usage": "対応のある2群で、データが正規分布に従わない（偏りが大きい）場合に使います。",
      "note": "サンプル数が少ないときにも選ばれやすい手法です。",
      "alternatives": []
    },
    "res_t_paired_or_wilcoxon": {
      "name": "対応のある t 検定 または Wilcoxon 符号付順位検定",
      "reason": "同じ人の前後のデータを比べる必要があるからです",
      "usage": "変化データが偏っていなければ t 検定を、偏っていれば W 検定を使います。",
      "note": "最終的な判断は、実際のデータ分布を確認してから行ってください。",
      "alternatives": []
    },
    "res_anova_one_way": {
      "name": "一元配置分散分析 (One-way ANOVA)",
      "reason": "別々の3つ以上のグループの数値を比べたいからです",
      "usage": "A群、B群、C群など、3つ以上のグループの平均値に差があるかを見たいときに使います。",
      "note": "どのグループ間に差があるかを知るには、さらに「多重比較」が必要です。",
      "alternatives": ["Kruskal-Wallis 検定"]
    },
    "res_kruskal_wallis": {
      "name": "Kruskal-Wallis 検定",
      "reason": "別々の3つ以上のグループの順位や偏りの大きい数値を比べたいからです",
      "usage": "一元配置分散分析の条件を満たさない場合に使います。",
      "note": "どのグループ間に差があるのかは別途多重比較で確認します。",
      "alternatives": []
    },
    "res_anova_or_kruskal": {
      "name": "一元配置分散分析 または Kruskal-Wallis 検定",
      "reason": "別々の3つ以上のグループを比べる必要があるからです",
      "usage": "偏りがなければ一元配置分散分析、あればKruskal-Wallis検定を使います。",
      "note": "実際のデータの偏り具合を見て決定してください。",
      "alternatives": []
    },
    "res_anova_repeated": {
      "name": "反復測定分散分析",
      "reason": "同じ人を3回以上、繰り返し測定した数値を比べたいからです",
      "usage": "1ヶ月後、2ヶ月後、3ヶ月後など、時間の経過に伴う変化を見たいときに使います。",
      "note": "欠測値（途中で測定できなかったデータ）の扱いに注意が必要です。",
      "alternatives": ["Friedman 検定"]
    },
    "res_friedman": {
      "name": "Friedman 検定",
      "reason": "同じ人を3回以上測定した順位や偏りの大きい数値を比べたいからです",
      "usage": "反復測定分散分析の条件を満たさない場合に使います。",
      "note": "",
      "alternatives": []
    },
    "res_anova_rep_or_friedman": {
      "name": "反復測定分散分析 または Friedman 検定",
      "reason": "同じ人を3回以上測定したデータを比べる必要があるからです",
      "usage": "偏りがなければ反復測定分散分析、あればFriedman検定を使います。",
      "note": "実際のデータの偏り具合を見て決定してください。",
      "alternatives": []
    },
    "res_chi_square": {
      "name": "カイ二乗検定 (または Fisher の正確確率検定)",
      "reason": "カテゴリデータ同士の割合の違いを見たいからです",
      "usage": "男女別での合格・不合格の割合の違いなどを比べる場合に使います。",
      "note": "1つのセル当たりのデータ（期待値）が少ない場合は Fisher の正確確率検定を使います。",
      "alternatives": []
    },
    "res_pearson": {
      "name": "Pearson の積率相関係数",
      "reason": "2つの数値がどのように連動しているかを見たいからです",
      "usage": "身長と体重のように、一方が増えればもう一方も増える直線的な関係を見たいときに使います。",
      "note": "外れ値（極端な値）に影響を受けやすいです。",
      "alternatives": ["Spearman の順位相関係数"]
    },
    "res_spearman": {
      "name": "Spearman の順位相関係数",
      "reason": "順位データ、または外れ値の多い数値の関連を見たいからです",
      "usage": "Pearsonの相関の条件を満たさない場合や、順位同士の関係を見たいときに使います。",
      "note": "",
      "alternatives": []
    },
    "res_correlation_unknown": {
      "name": "Pearson 相関 または Spearman 順位相関",
      "reason": "2つのデータの関連を見たいからです",
      "usage": "直線の関係が見えれば Pearson、そうでなければ Spearman を使います。",
      "note": "まずは散布図（グラフ）を描いてみてください。",
      "alternatives": []
    },
    "res_regression": {
      "name": "単回帰分析 または 重回帰分析",
      "reason": "ある数値の結果を、別のデータを使って予測したいからです",
      "usage": "売上を広告費から予測するなど、原因と結果の関係を数式にしたいときに使います。",
      "note": "原因となるデータ（説明変数）が1つなら「単回帰」、2つ以上なら「重回帰」を使います。",
      "alternatives": []
    },
    "res_logistic": {
      "name": "ロジスティック回帰",
      "reason": "「はい/いいえ」などの2択の結果になる確率を予測したいからです",
      "usage": "ある出来事が起こる確率をいくつかのデータから予測したいときに使います。",
      "note": "",
      "alternatives": []
    },
    "res_survival": {
      "name": "Kaplan-Meier 曲線 + log-rank 検定",
      "reason": "イベント（死亡や再発など）が起こるまでの時間を比べたいからです",
      "usage": "治療法Aと治療法Bで、再発までの期間に違いがあるかを見たいときに使います。",
      "note": "「打ち切り（途中で追跡できなくなった人）」データも有効に扱えます。",
      "alternatives": []
    }
  }
};
