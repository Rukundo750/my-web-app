pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'rukundo750/my-web-app'
        DOCKER_CREDENTIALS_ID = 'docker-hub-credentials'
        PATH = "C:\\Users\\user\\AppData\\Local\\Programs\\DockerDesktop\\resources\\bin;${env.PATH}"
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }
        stage('Install') {
            steps {
                bat 'npm install'
            }
        }
        stage('Test') {
            steps {
                bat 'npm test'
            }
        }
        stage('Build Docker Image') {
            steps {
                bat 'docker build -t %DOCKER_IMAGE%:latest -t %DOCKER_IMAGE%:%BUILD_NUMBER% .'
            }
        }
        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(credentialsId: env.DOCKER_CREDENTIALS_ID, usernameVariable: 'DH_USER', passwordVariable: 'DH_PASS')]) {
                    bat 'echo %DH_PASS%| docker login -u %DH_USER% --password-stdin'
                    bat 'docker push %DOCKER_IMAGE%:latest'
                    bat 'docker push %DOCKER_IMAGE%:%BUILD_NUMBER%'
                }
            }
        }
        stage('Deploy to Local Docker Host') {
            steps {
                bat 'docker rm -f my-web-app || exit /b 0'
                bat 'docker run -d --name my-web-app -p 8090:3000 %DOCKER_IMAGE%:latest'
            }
        }
        stage('Verify Deployment') {
            steps {
                bat 'ping -n 6 127.0.0.1 > nul'
                bat 'curl http://localhost:8090'
            }
        }
    }
}