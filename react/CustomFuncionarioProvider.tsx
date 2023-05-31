import React, { createContext, useContext, useMemo } from 'react'
import { useQuery } from 'react-apollo'
import PROFILE from './graphql/profile.gql'

export interface Data {
  profile: Profile
}

export interface Profile {
  customFields: CustomField[]
  email: string
}

export interface CustomField {
  cacheId: string
  key: string
  value: string
}

const CustomFuncionarioProviderContext = createContext<{
  colaborador: boolean
  loading: boolean
}>({ colaborador: false, loading: true })

export default function CustomFuncionarioProvider(props: {
  children: React.ReactElement
}) {
  const { data, loading } = useQuery<Data>(PROFILE, {
    ssr: false,
    fetchPolicy: 'network-only',
  })

  const isFuncionario = useMemo(() => {
    if (!data) {
      return false
    }

    const funcionario = data?.profile?.customFields?.find(
      field => field.key === 'colaborador'
    )?.value

    return funcionario === 'true'
  }, [data])

  return (
    <CustomFuncionarioProviderContext.Provider
      value={{ colaborador: isFuncionario, loading }}
    >
      {props.children}
    </CustomFuncionarioProviderContext.Provider>
  )
}

export const useProfileContext = () => {
  const context = useContext(CustomFuncionarioProviderContext)

  if (!context) {
    throw new Error('Erro ao tentar usar o hook useProfileContext')
  }

  return context
}
