import parser from '@babel/parser';
import traverse from '@babel/traverse';
import generate from '@babel/generator';
import t from '@babel/types';



const getClassName = (node) => {
  const attr = node.openingElement.attributes.find(
    (attr) => attr.name?.name === 'className'
  );
  return attr?.value.value || '';
};

const setClassName = (node, newClassName) => {
  const attr = node.openingElement.attributes.find(
    (attr) => attr.name?.name === 'className'
  );
  if (attr) {
    attr.value = t.stringLiteral(newClassName);
  } else {
    node.openingElement.attributes.push(
      t.jSXAttribute(t.jSXIdentifier('className'), t.stringLiteral(newClassName))
    );
  }
};



/**
 * Recursively flattens the grid.
 * Finds all "leaf" nodes (inputs/checkboxes) and "lifts" them,
 * transforming their classes in the process.
 */
function liftAndTransform(nodes) {
  let liftedChildren = [];

  for (const node of nodes) {
    if (node.type !== 'JSXElement') {
      continue;
    }

    const className = getClassName(node);



    const isLeaf = className.includes('mb-3') || className.includes('form-check');

    if (isLeaf) {

      let newClasses = className.split(' ')
        .filter(c => !c.startsWith('col-'))
        .filter(c => c !== 'mb-3');

      newClasses.unshift('mb-3a', 'col-span-1');


      newClasses = [...new Set(newClasses)];

      setClassName(node, newClasses.join(' '));
      liftedChildren.push(node);
    }


    else if (className.startsWith('row g-') || className.startsWith('col-')) {

      liftedChildren.push(...liftAndTransform(node.children));
    }

    else {

      liftedChildren.push(node);
    }
  }
  return liftedChildren;
}



export const transform = async (code) => {
  const ast = parser.parse(code, {
    sourceType: 'module',
    plugins: ['jsx', 'typescript'],
  });

  traverse.default(ast, {
    JSXElement(path) {
      const { node } = path;
      const className = getClassName(node);




      if (node.openingElement.name.name === 'i' && className.includes('fa-gear text-black')) {
        setClassName(node, 'fa-solid fa-gear text-[var(--primary-dark)]');
        node.openingElement.attributes = node.openingElement.attributes
          .filter(attr => attr.name?.name !== 'style');
        console.log('  -> [TRANSFORM] Updated gear icon');
      }


      if (node.openingElement.name.name === 'span' && node.children.some(c => c.type === 'JSXText' && c.value.includes('×'))) {

        node.children = [
          t.jSXElement(
            t.jSXOpeningElement(t.jSXIdentifier('i'), [
              t.jSXAttribute(t.jSXIdentifier('className'), t.stringLiteral('fa-solid fa-xmark')),
              t.jSXAttribute(t.jSXIdentifier('style'), t.jSXExpressionContainer(
                t.objectExpression([
                  t.objectProperty(t.identifier('fontSize'), t.stringLiteral('20px'))
                ])
              ))
            ]),
            t.jSXClosingElement(t.jSXIdentifier('i')),
            []
          )
        ];
        console.log('  -> [TRANSFORM] Updated close icon');
      }




      if (className.startsWith('row g-4')) {
        const parentClassName = getClassName(path.parentPath.node);
        if (parentClassName === 'card-body p-4') {
          console.log(`  -> [TRANSFORM] Found grid block: ${className}. Lifting children...`);


          const newChildren = liftAndTransform(node.children);


          node.children = newChildren;


          setClassName(node, className.replace('row ', ''));
        }
      }
    },
  });

  const { code: newCode } = generate.default(ast, {}, code);
  return newCode;
};