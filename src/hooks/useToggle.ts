import { useState } from "react";

export function useToggle(initial = false) {
  const [on, setOn] = useState(initial);
  const toggle = () => setOn((prev) => !prev);

  // 상태, 함수 반환
  return { on, toggle };
}
