import { useQuery } from '@tanstack/react-query'
import { useAuth } from '../auth-provider'
import {
  APP_COLORS,
  APP_COLOR_STYLES,
  APP_IDS,
  APP_LABELS,
  PLAIN_STYLE,
} from '../app-colors/palette'
import type { AppColor, AppId } from '../app-colors/palette'
import { appColorsQueryOptions, useSaveAppColors } from '#/queries/app-colors'
import { Section } from './section'

const SWATCH =
  'size-7 cursor-pointer appearance-none rounded-full outline-offset-2 outline-base-content checked:outline-2 focus-visible:outline-2'

export function AppColorsSection() {
  const { isAuthenticated } = useAuth()
  const { data } = useQuery({
    ...appColorsQueryOptions,
    enabled: isAuthenticated,
  })
  const save = useSaveAppColors()
  const colors = data?.colors ?? {}

  const choose = (id: AppId, color: AppColor | null) => {
    const next = { ...colors }
    if (color) next[id] = color
    else delete next[id]
    save.mutate(next)
  }

  return (
    <Section title="App colors">
      <p className="text-sm text-base-content/60">
        Cards on the home page are plain until you pick a color.
      </p>
      {!isAuthenticated ? (
        <p className="text-sm text-base-content/60">
          Sign in to choose colors.
        </p>
      ) : (
        <div className="space-y-4">
          {APP_IDS.map((id) => (
            <fieldset key={id} className="space-y-1">
              <legend className="text-sm font-medium">{APP_LABELS[id]}</legend>
              <div className="flex flex-wrap gap-3">
                <input
                  type="radio"
                  name={`app-color-${id}`}
                  aria-label={`${APP_LABELS[id]} plain`}
                  checked={!colors[id]}
                  onChange={() => choose(id, null)}
                  className={`${SWATCH} border border-base-content/30 ${PLAIN_STYLE.swatch}`}
                />
                {APP_COLORS.map((color) => (
                  <input
                    key={color}
                    type="radio"
                    name={`app-color-${id}`}
                    aria-label={`${APP_LABELS[id]} ${color}`}
                    checked={colors[id] === color}
                    onChange={() => choose(id, color)}
                    className={`${SWATCH} ${APP_COLOR_STYLES[color].swatch}`}
                  />
                ))}
              </div>
            </fieldset>
          ))}
        </div>
      )}
    </Section>
  )
}
