@ECHO OFF
REM Copies package\ into the local FHIR package cache as fhir.experimental.template#dev,
REM so that an IG can use it with: template = fhir.experimental.template#dev
SET dest=%USERPROFILE%\.fhir\packages\fhir.experimental.template#dev
IF EXIST "%dest%" RMDIR /S /Q "%dest%"
ROBOCOPY "%~dp0package" "%dest%\package" /E /XF .index.json .index.db /NFL /NDL /NJH /NJS /NP > NUL
IF %ERRORLEVEL% GEQ 8 (
  ECHO Copy failed.
  EXIT /B 1
)
ECHO Installed in %dest%
