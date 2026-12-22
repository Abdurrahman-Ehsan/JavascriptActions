const core = require('@actions/core');
const github = require('@actions/github');
const exec = require('@actions/exec');

function execution(){
core.notice('Hello from my Custom Java Script Actions');
}

execution();