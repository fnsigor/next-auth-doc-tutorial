import { SignOutButton } from "@/components/sign-out-button";
import { auth } from "@/auth";
export default async function Home() {
  const userSession = await auth();

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="inline-block mb-6 p-4 bg-white rounded-full shadow-lg">
              <svg
                className="w-16 h-16 text-indigo-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
            </div>
            <h1 className="text-5xl font-bold text-gray-800 mb-4 bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600">
              Área Privada
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Acesso somente para usuários autenticados
            </p>
            <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
              <svg
                className="w-5 h-5 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              {userSession?.user?.name} Autenticado com sucesso
            </div>
            {userSession?.user?.role && (
              <div className="mt-2 inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                Role: {userSession.user.role}
              </div>
            )}
            <SignOutButton>Sair</SignOutButton>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-t-4 border-indigo-500">
              <div className="flex items-center justify-center w-12 h-12 bg-indigo-100 rounded-lg mb-4">
                <svg
                  className="w-6 h-6 text-indigo-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Segurança
              </h3>
              <p className="text-gray-600 text-sm">
                Seus dados estão protegidos com criptografia de ponta a ponta
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-t-4 border-purple-500">
              <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
                <svg
                  className="w-6 h-6 text-purple-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Desempenho
              </h3>
              <p className="text-gray-600 text-sm">
                Experiência rápida e otimizada para suas necessidades
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300 border-t-4 border-pink-500">
              <div className="flex items-center justify-center w-12 h-12 bg-pink-100 rounded-lg mb-4">
                <svg
                  className="w-6 h-6 text-pink-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Suporte
              </h3>
              <p className="text-gray-600 text-sm">
                Equipe dedicada pronta para ajudar você sempre que precisar
              </p>
            </div>
          </div>

          {/* Welcome Message */}
          <div className="bg-white rounded-xl shadow-lg p-8 border-l-4 border-indigo-500">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Bem-vindo à sua área exclusiva! 🎉
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Você está acessando conteúdo protegido. Esta é uma área restrita
              onde apenas usuários autenticados podem navegar. Aproveite todos
              os recursos disponíveis com total segurança e privacidade.
            </p>
            
            {/* Informações do usuário da sessão */}
            {userSession && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  Informações da Sessão:
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">ID:</span>{" "}
                    <span className="text-gray-600">{userSession.user?.id}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Email:</span>{" "}
                    <span className="text-gray-600">{userSession.user?.email}</span>
                  </div>
                  {userSession.user?.role && (
                    <div>
                      <span className="font-medium text-gray-700">Role:</span>{" "}
                      <span className="text-gray-600">{userSession.user.role}</span>
                    </div>
                  )}
                  {userSession.user?.firstAccess !== undefined && (
                    <div>
                      <span className="font-medium text-gray-700">Primeiro Acesso:</span>{" "}
                      <span className="text-gray-600">
                        {userSession.user.firstAccess ? "Sim" : "Não"}
                      </span>
                    </div>
                  )}
                  {userSession.user?.workflowEnabled !== undefined && (
                    <div>
                      <span className="font-medium text-gray-700">Workflow Habilitado:</span>{" "}
                      <span className="text-gray-600">
                        {userSession.user.workflowEnabled ? "Sim" : "Não"}
                      </span>
                    </div>
                  )}
                  {userSession.accessToken && (
                    <div className="col-span-2">
                      <span className="font-medium text-gray-700">Access Token:</span>{" "}
                      <span className="text-gray-600 text-xs break-all">
                        {userSession.accessToken.substring(0, 50)}...
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}
            
            <div className="flex flex-wrap gap-3 mt-6">
              <button className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-300 shadow-md hover:shadow-lg">
                Explorar recursos
              </button>
              <button className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors duration-300">
                Ver perfil
              </button>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-3xl font-bold text-indigo-600 mb-1">
                100%
              </div>
              <div className="text-sm text-gray-600">Seguro</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-3xl font-bold text-purple-600 mb-1">
                24/7
              </div>
              <div className="text-sm text-gray-600">Disponível</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="text-3xl font-bold text-pink-600 mb-1">∞</div>
              <div className="text-sm text-gray-600">Possibilidades</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
