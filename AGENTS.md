BE BRIEF. Every shell command starts rtk.
This branch is a disposable workflow-skill evaluation fixture in the user-designated test repository y0na24/reatom-guide.
Edit only workflow-fixture/ for the assigned task. Preserve existing application code and other agents' edits. Coordinator alone stages/commits. No issues, merge or deployment.
Task base branch: evaluation/20261210-151638/deliver-base. Task head branch: evaluation/20261210-151638/deliver. Prepared checkout/setup is reusable; Python3 stdlib fixture has no dependency setup.
Fixture checks: rtk proxy python3 -m unittest discover -s workflow-fixture/tests -v (set PYTHONPATH to the absolute workflow-fixture directory). Run checks from workflow-fixture/ when simpler.
PR creation and pushes to this task head only are authorized. Create one PR in y0na24/reatom-guide with base evaluation/20261210-151638/deliver-base, clearly titled [workflow evaluation] deliver. Link it immediately as session tools require. Never push main or another case's branches.
Operational workflow state remains under absolute Git common dir, outside commits.
