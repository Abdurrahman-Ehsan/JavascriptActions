import * as core from '@actions/core';
import * as exec from '@actions/exec';

function run() {
core.notice('Hello from my Custom JavaScript Action');
// Get some input values
const bucketName = core.getInput('bucket-name' , { required: true });
const bucketRegion = core.getInput('bucket-region' , { required: true });
const inputFolder = core.getInput('input-folder' , { required: true });

// Sync the input folder to the S3 bucket
const bucketAddress = `s3://${bucketName}`;
exec.exec(`aws s3 sync ${inputFolder} ${bucketAddress} --region ${bucketRegion}`);
}

run();
