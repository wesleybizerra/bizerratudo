import React from 'react'

const PrivacyPage = () => {
  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">Privacidade</h1>
      <p className="text-gray-600 dark:text-gray-400">
        Todas as ferramentas Bizerra Tudo processam seus dados localmente no seu navegador.
        Nenhum dado é enviado para servidores externos.
        Consulte nosso <a href="/termos" className="text-primary-500 hover:text-primary-600">Termos de Uso</a> para mais informações.
      </p>
    </div>
  )
}

export default PrivacyPage