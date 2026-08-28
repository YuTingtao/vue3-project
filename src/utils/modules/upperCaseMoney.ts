/* eslint-disable complexity */

// 将数字金额转换为中文大写金额
export function upperCaseMoney(amount: number | string) {
  if (!amount) {
    return '零元整';
  }

  let n = Number(amount);
  if (isNaN(n)) {
    throw new Error('传入的参数不是有效的数字');
  }

  const isNegative = n < 0;
  n = Math.abs(n);
  n = Math.round(n * 100) / 100;

  if (n >= 1e16) {
    throw new Error('金额超出可转换范围（最大支持9999万亿）');
  }

  const cnNums = ['零', '壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖'];
  const cnUnits = ['', '拾', '佰', '仟'];
  const cnBigUnits = ['', '万', '亿', '万亿'];

  if (n === 0) {
    return '零元整';
  }

  const [intStr, decStr] = n.toFixed(2).split('.');
  const intPart = parseInt(intStr, 10);
  const jiao = parseInt(decStr[0], 10);
  const fen = parseInt(decStr[1], 10);

  let result = '';

  // ========== 处理整数部分 ==========
  if (intPart > 0) {
    const intString = intPart.toString();
    const len = intString.length;
    const groupCount = Math.ceil(len / 4);
    const padded = intString.padStart(groupCount * 4, '0');

    let prevSectionAllZero = false; // 前面的节是否全为零

    for (let g = 0; g < groupCount; g++) {
      const section = padded.substring(g * 4, (g + 1) * 4);
      const sectionNum = parseInt(section, 10);
      const bigUnitIndex = groupCount - 1 - g;

      if (sectionNum === 0) {
        prevSectionAllZero = true;
        continue;
      }

      // 前面有零节且已有输出内容时，补一个"零"
      if (prevSectionAllZero && result.length > 0) {
        result += '零';
      }
      prevSectionAllZero = false;

      // 每节内部独立处理前导零
      let sectionResult = '';
      let innerZeroFlag = false;

      for (let i = 0; i < 4; i++) {
        const digit = parseInt(section[i], 10);
        const unitIndex = 3 - i;

        if (digit === 0) {
          // 只有当本节已经有非零数字输出后，后续的零才标记
          if (sectionResult.length > 0) {
            innerZeroFlag = true;
          }
          // 本节尚未输出任何内容时的前导零 → 直接跳过，不标记
        } else {
          if (innerZeroFlag) {
            sectionResult += '零';
            innerZeroFlag = false;
          }
          sectionResult += cnNums[digit] + cnUnits[unitIndex];
        }
      }

      result += sectionResult + cnBigUnits[bigUnitIndex];
    }

    result += '元';
  }

  // ========== 处理小数部分 ==========
  if (jiao === 0 && fen === 0) {
    result += '整';
  } else {
    if (jiao > 0) {
      result += cnNums[jiao] + '角';
    } else if (intPart > 0) {
      result += '零';
    }
    if (fen > 0) {
      result += cnNums[fen] + '分';
    }
  }

  if (isNegative) {
    result = '负' + result;
  }

  return result;
}
