export type NavItem = {
  label: string;
  path?: string;
  children?: NavItem[];
};

export const navigation: NavItem[] = [
  {
    label: "Supervised Learning",
    children: [
      {
        label: "Linear Regression",
        path: "/algorithms/linear-regression",
      },
      {
        label: "Logistic Regression",
        path: "/algorithms/logistic-regression",
      },
      {
        label: "Decision Tree",
        path: "/algorithms/decision-tree",
        children: [
          {
            label: "Mathematical Foundations",
            path: "/algorithms/decision-tree/foundations",
          },
          {
            label: "Decision Tree Algorithms",
            path: "/algorithms/decision-tree/algorithms",
          },
          {
            label: "Entropy",
            path: "/algorithms/decision-tree/entropy",
          },
          {
            label: "Gini Impurity",
            path: "/algorithms/decision-tree/gini-impurity",
          },
        ],
      },
      {
        label: "Random Forest",
        path: "/algorithms/random-forest",
        children: [
          {
            label: "Mathematical Foundations",
            path: "/algorithms/random-forest/foundations",
          },
          {
            label: "Random Forest Algorithms",
            path: "/algorithms/random-forest/algorithms",
          },
        ],
      },
      {
        label: "SVM",
        path: "/algorithms/svm",
      },
      {
        label: "KNN",
        path: "/algorithms/knn",
      },
      {
        label: "Naive Bayes",
        path: "/algorithms/naive-bayes",
      },
      {
        label: "Gradient Boosting",
        path: "/algorithms/gradient-boosting",
      },
    ],
  },
  {
    label: "Unsupervised Learning",
    children: [
      {
        label: "K-Means",
        path: "/algorithms/k-means",
      },
      {
        label: "DBSCAN",
        path: "/algorithms/dbscan",
      },
      {
        label: "Hierarchical Clustering",
        path: "/algorithms/hierarchical-clustering",
      },
      {
        label: "GMM",
        path: "/algorithms/gmm",
      },
    ],
  },
  {
    label: "Dimensionality Reduction",
    children: [
      {
        label: "PCA",
        path: "/algorithms/pca",
      },
      {
        label: "t-SNE",
        path: "/algorithms/t-sne",
      },
      {
        label: "UMAP",
        path: "/algorithms/umap",
      },
    ],
  },
  {
    label: "Deep Learning",
    children: [
      {
        label: "Perceptron",
        path: "/algorithms/perceptron",
      },
      {
        label: "MLP",
        path: "/algorithms/mlp",
      },
      {
        label: "CNN",
        path: "/algorithms/cnn",
      },
      {
        label: "RNN",
        path: "/algorithms/rnn",
      },
      {
        label: "Transformer",
        path: "/algorithms/transformer",
      },
      {
        label: "GNN",
        path: "/algorithms/gnn",
      },
    ],
  },
  {
    label: "Implementation",
    path: "/implementation",
  },
  {
    label: "Experiments",
    path: "/experiments",
  },
];