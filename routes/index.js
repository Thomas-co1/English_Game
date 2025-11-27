const express = require('express');
const router = express.Router();
const { Questions } = require('../model/index.js');
const fs = require('fs');
const path = require('path');

const IA = 




/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

// Route to get orange questions as AI
router.get('/ORANGE', async function(req, res, next) {
    try {
        const questions = await Questions.findAll({ where: { domain: 'IA' } });
        res.json(questions);
    } catch (error) {
        next(error);
    }
});

// Route to get green questions as UtilityApp
router.get('/GREEN', async function(req, res, next) {
    try {
        const questions = await Questions.findAll({ where: { domain: 'UtilityApp' } });
        res.json(questions);
    } catch (error) {
        next(error);
    }
});

// Route to get purple questions as Danger
router.get('/PURPLE', async function(req, res, next) {
    try {
        const questions = await Questions.findAll({ where: { domain: 'Danger' } });
        res.json(questions);
    } catch (error) {
        next(error);
    }
});

// Route to get blue questions as InternetKnowledge
router.get('/BLUE', async function(req, res, next) {
    try {
        const questions = await Questions.findAll({ where: { domain: 'InternetKnowledge' } });
        res.json(questions);
    } catch (error) {
        next(error);
    }
});

// Route pour obtenir une question aléatoire basée sur la couleur
router.get('/random-question/:color', function(req, res, next) {
    try {
        const color = req.params.color.toUpperCase();
        console.log('Color requested:', color);
        
        const dataPath = path.join(__dirname, '../data/data.json');
        console.log('Data path:', dataPath);
        
        const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
        console.log('Data loaded, keys:', Object.keys(data));
        
        let questions = [];
        
        // Mapper les couleurs aux catégories de questions
        // ORANGE → IA (Artificial Intelligence)
        // BLUE → General Knowledge
        // PURPLE → Dangers of the Internet
        // GREEN → Utility Applications
        // BLACK → Good Luck
        switch(color) {
            case 'ORANGE':
                questions = data.questions_artificial_intelligence || [];
                break;
            case 'BLUE':
                questions = data.questions_general_knowledge || [];
                break;
            case 'PURPLE':
                questions = data.questions_dangers_internet || [];
                break;
            case 'GREEN':
                questions = data.questions_utility_applications || [];
                break;
            case 'BLACK':
                questions = data.questions_good_luck || [];
                break;
            default:
                questions = data.questions_general_knowledge || [];
        }
        
        console.log('Questions found:', questions.length);
        
        if (questions.length === 0) {
            return res.status(404).json({ error: 'No questions found' });
        }
        
        // Sélectionner une question aléatoire
        const randomIndex = Math.floor(Math.random() * questions.length);
        const randomQuestion = questions[randomIndex];
        
        console.log('Sending question:', randomQuestion);
        res.json(randomQuestion);
    } catch (error) {
        console.error('Error in /random-question:', error);
        res.status(500).json({ error: error.message });
    }
});


module.exports = router;
