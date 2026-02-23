# Git setup – push to desiology (crescent branch)

This project is not yet a Git repo. To connect it to GitHub and push the **crescent** branch:

## 1. Open terminal in project folder

```powershell
cd "c:\Users\My Pc\Downloads\crescent-enterprises-homepage"
```

## 2. Initialize Git and add remote

```powershell
git init
git remote add origin https://github.com/hamzabbasi0/desiology.git
```

## 3. Create crescent branch and push

```powershell
git checkout -b crescent
git add .
git commit -m "Crescent Enterprises homepage"
git push -u origin crescent
```

If the remote already exists (e.g. from a clone), use:

```powershell
git remote set-url origin https://github.com/hamzabbasi0/desiology.git
```

Then create the branch, commit, and push as above.
