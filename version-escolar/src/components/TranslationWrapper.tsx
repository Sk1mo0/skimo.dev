import type React from "react"
import { useTranslation } from "react-i18next"

interface TranslationWrapperProps {
  children: (t: (key: string) => string) => React.ReactNode
}

export const TranslationWrapper: React.FC<TranslationWrapperProps> = ({ children }) => {
  const { t, ready } = useTranslation("Landing")

  if (!ready) return null // or a loading indicator

  return <>{children(t)}</>
}

