pipeline {
  agent any
  options { disableConcurrentBuilds(); timestamps() }
  triggers { githubPush() }
  stages {
    stage('Checkout') { steps { checkout scm } }
    stage('Install') { steps { sh 'npm ci --omit=dev' } }
    stage('Test') { steps { sh 'npm test' } }
    stage('Deploy') { steps {
      sh 'rsync -a --delete --exclude=.git --exclude=.venv --exclude=node_modules ./ /opt/express-frontend/'
      sh 'cd /opt/express-frontend && npm ci --omit=dev'
      sh 'sudo /usr/bin/systemctl restart express-frontend'
      sh 'sleep 3; curl --fail --retry 5 --retry-connrefused --retry-delay 2 http://127.0.0.1:3000/health'
    } }
  }
}
