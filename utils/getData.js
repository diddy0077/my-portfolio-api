import path from 'node:path'
import fs from 'node:fs/promises'

 export const getProjectsData = async () => {
  const pathToRoot = process.cwd()
  const pathToResource = path.join(pathToRoot, 'data', 'projects.json')
   const data = await fs.readFile(pathToResource, 'utf8')
   const projects = JSON.parse(data)
   return projects
}

 export const getCodeLabData = async () => {
  const pathToRoot = process.cwd()
  const pathToResource = path.join(pathToRoot, 'data', 'codelab.json')
   const data = await fs.readFile(pathToResource, 'utf8')
   const codeLab = JSON.parse(data)
   return codeLab
}

 export const feedbacksData = async () => {
  const pathToRoot = process.cwd()
  const pathToResource = path.join(pathToRoot, 'data', 'feedbacks.json')
   const data = await fs.readFile(pathToResource, 'utf8')
   const feedbacks = JSON.parse(data)
   return feedbacks
}