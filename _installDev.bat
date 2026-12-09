@ECHO OFF
REM Copies the template into the local FHIR package cache as fhir.experimental.template#dev,
REM so that an IG can use it with: template = fhir.experimental.template#dev
REM The cache gets the repository's layout: package\package.json, and the template's folders
REM (and config.json, if there is one) next to package\.
SETLOCAL
SET src=%~dp0
SET dest=%USERPROFILE%\.fhir\packages\fhir.experimental.template#dev
IF EXIST "%dest%" RMDIR /S /Q "%dest%"
MKDIR "%dest%\package"
COPY /Y "%src%package\package.json" "%dest%\package\" > NUL || GOTO failed
IF EXIST "%src%config.json" COPY /Y "%src%config.json" "%dest%\" > NUL || GOTO failed
FOR %%d IN (config content data includes layouts liquid scripts translations) DO (
  IF EXIST "%src%%%d\" (
    ROBOCOPY "%src%%%d" "%dest%\%%d" /E /XF .index.json .index.db /NFL /NDL /NJH /NJS /NP > NUL
    IF ERRORLEVEL 8 GOTO failed
  )
)
ECHO Installed in %dest%
EXIT /B 0
:failed
ECHO Copy failed.
EXIT /B 1
