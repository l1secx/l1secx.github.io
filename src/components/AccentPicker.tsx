import { useTranslation } from 'react-i18next'
import { ACCENTS, useAccent } from '../hooks/useAccent'

export default function AccentPicker() {
  const { t } = useTranslation()
  const { accent, setAccent } = useAccent()
  return <div className="accent-picker" role="radiogroup" aria-label={t('accent.label')}>
    {ACCENTS.map(key => <button
      key={key}
      type="button"
      role="radio"
      aria-checked={accent === key}
      aria-label={t(`accent.${key}`)}
      title={t(`accent.${key}`)}
      data-swatch={key}
      className={accent === key ? 'is-on' : undefined}
      onClick={() => setAccent(key)}
    />)}
  </div>
}
