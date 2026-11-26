pipeline {
    agent any

    stages {
        stage('Clone') {
            steps {
                checkout scm
                echo 'Repository cloned from GitHub'
            }
        }
        stage('Install') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'npm install'
            }
        }
        stage('Test') {
            steps {
                echo 'Running tests...'
                bat 'npm test'
            }
        }
        stage('Build') {
            steps {
                echo 'Building the project...'
                bat 'npm run build'
            }
        }
        stage('Deploy') {
            steps {
                echo 'Deploying to staging...'
            }
        }
    }
}