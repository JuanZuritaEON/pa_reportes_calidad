import { useState, useEffect } from 'react'
import { Texts } from '../utils'

export const useLiferayData = () => {
  const [loading, setLoading] = useState(true)
  const [liferayUser, setLiferayUser] = useState({
    data: {
      nameUser: Texts.NAME_USER,
      numOtorgante: Texts.DEFAULT_CONSULT_NUMBER,
      token: '',
      userId: 0
    },
  })

  useEffect(() => {
    if (window.Liferay) {
      const Liferay = window.Liferay
      const userId = Liferay.ThemeDisplay.getUserId()
      const initRequest = async () => {
        try {
          await Liferay.Service(
            [
              {
                '/properties.properties/get-init-user-properties': { userId },
              },
            ],
            (obj: any) => {
              try {
                const data = {
                  nameUser: JSON.parse(obj[0]).nameUser,
                  numOtorgante: JSON.parse(obj[0]).numOtorgante,
                  token: JSON.parse(obj[0]).token,
                  userId: JSON.parse(obj[0]).userId,
                }
                setLiferayUser({data})
              } catch (error) {
                return error
              }
            }
          )
        } catch (error) {
          console.log(error)
        } finally {
          setLoading(false)
        }
      }
      initRequest()
    } else setLoading(false)
  }, [])
  return { loading, liferayUser }
}
