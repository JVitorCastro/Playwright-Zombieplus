const { test, expect } = require('@playwright/test')
const { LoginPage } = require('../pages/LoginPage')
const { Toast } = require('../pages/Components')

let loginPage
let toast

test.beforeEach(({ page }) => {
  loginPage = new LoginPage(page)
  toast = new Toast(page)
})

test('Deve logar como administrador', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('admin@zombieplus.com', 'pwd123')
  await loginPage.isLoggedIn()
})

test('Não deve logar com senha incorreta', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('admin@zombieplus.com', '1223165')
  await loginPage.isLoggedIn()

  const message = 'Oops!Ocorreu um erro ao tentar efetuar o login. Por favor, verifique suas credenciais e tente novamente.'
  await toast.haveText(message)
})

test('Não deve logar quando email é inválido', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('admin@.com', '1223165')
  await loginPage.isLoggedIn()

  const message = 'Email incorreto'
  await loginPage.alertHaveText(message)
})

test('Não deve logar quando o email não é preenchido', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('', '1223165')
  await loginPage.isLoggedIn()

  await loginPage.alertHaveText('Campo obrigatório')
})

test('Não deve logar quando a senha não é preenchida', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('automato@gmail.com', '')
  await loginPage.isLoggedIn()

  await loginPage.alertHaveText('Campo obrigatório')
})

test('Não deve logar quando nenhum campo é preenchida', async ({ page }) => {
  await loginPage.visit()
  await loginPage.submit('', '')
  await loginPage.isLoggedIn()

  await loginPage.alertHaveText(['Campo obrigatório', 'Campo obrigatório'])
})