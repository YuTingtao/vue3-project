/* eslint-disable @typescript-eslint/no-explicit-any */
export interface ArrayToTreeProps {
  parentId?: string;
  id?: string;
  children?: string;
}

export interface TreeToArrayProps {
  children?: string;
  needChildren?: boolean;
}

// 数组转树
export function arrayToTree(arr: any[], props?: ArrayToTreeProps) {
  const parentId = props?.parentId || 'parentId';
  const id = props?.id || 'id';
  const children = props?.children || 'children';

  const map: Record<string, any> = {};
  const result: any[] = [];

  // 将数组中的每个对象放入map中，键为id
  arr.forEach((item) => {
    map[item[id]] = { ...item, [children]: [] };
  });

  // 遍历数组，将每个对象添加到其父对象的children数组中
  arr.forEach((item) => {
    if (!item[parentId]) {
      result.push(map[item[id]]);
    } else {
      if (map[item[parentId]]) {
        map[item[parentId]][children]?.push(map[item[id]]);
      }
    }
  });

  return result;
}

// 树转数组
export function treeToArray(tree: any[], props?: TreeToArrayProps) {
  const childrenKey = props?.children || 'children';
  const result: any[] = [];

  function traverse(node: any) {
    if (!node) return;

    const { [childrenKey]: _children, ...restNode } = node;
    if (props?.needChildren) {
      result.push(node);
    } else {
      result.push(restNode);
    }

    if (Array.isArray(node[childrenKey])) {
      node[childrenKey].forEach((child: any) => traverse(child));
    }
  }

  tree.forEach((rootNode) => traverse(rootNode));

  return result;
}
