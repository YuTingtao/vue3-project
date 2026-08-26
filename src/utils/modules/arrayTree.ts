/* eslint-disable @typescript-eslint/no-explicit-any */
type TreeArr = Array<{ [key: string]: any }>;

/**
 * 数组转树
 * @param {Array} arr 数组
 * @returns {Array}
 */
export function arrayToTree(arr: TreeArr) {
  const map: Record<string, any> = {};
  const result: TreeArr[] = [];

  // 将数组中的每个对象放入map中，键为id
  arr.forEach((item) => {
    map[item.id] = { ...item, children: [] };
  });

  // 遍历数组，将每个对象添加到其父对象的children数组中
  arr.forEach((item) => {
    if (!item.parentId) {
      result.push(map[item.id]);
    } else {
      if (map[item.parentId]) {
        map[item.parentId].children?.push(map[item.id]);
      }
    }
  });

  return result;
}

/**
 * 树转数组
 * @param {Array} tree 树
 * @returns {Array}
 */
export function treeToArray(tree: TreeArr) {
  const result: TreeArr = [];

  function traverse(node: any) {
    if (!node) return;
    result.push(node);
    if (Array.isArray(node.children)) {
      node.children.forEach((child: any) => traverse(child));
    }
  }

  tree.forEach((rootNode) => traverse(rootNode));

  return result;
}
