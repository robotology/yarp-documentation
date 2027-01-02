/*
 @licstart  The following is the entire license notice for the JavaScript code in this file.

 The MIT License (MIT)

 Copyright (C) 1997-2020 by Dimitri van Heesch

 Permission is hereby granted, free of charge, to any person obtaining a copy of this software
 and associated documentation files (the "Software"), to deal in the Software without restriction,
 including without limitation the rights to use, copy, modify, merge, publish, distribute,
 sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is
 furnished to do so, subject to the following conditions:

 The above copyright notice and this permission notice shall be included in all copies or
 substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING
 BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
 NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
 DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

 @licend  The above is the entire license notice for the JavaScript code in this file
*/
var NAVTREE =
[
  [ "YARP", "index.html", [
    [ "Welcome to YARP", "index.html", "index" ],
    [ "YARP Modules", "topics.html", "topics" ],
    [ "Other Pages", "usergroup0.html", [
      [ "README", "md_src_2commands_2yarpActionsPlayer_2README.html", null ],
      [ "Introduction", "Introduction.html", [
        [ "Software for Humanoid Robots: The YARP Approach", "note_yarp_philosophy.html", [
          [ "One processor is never enough.", "note_yarp_philosophy.html#philosophy_many", null ],
          [ "Modularity.", "note_yarp_philosophy.html#philosophy_module", null ],
          [ "Minimal interference.", "note_yarp_philosophy.html#philosophy_interfere", null ],
          [ "Stopping hurts.", "note_yarp_philosophy.html#philosophy_stopping", null ],
          [ "Humility helps.", "note_yarp_philosophy.html#philosophy_humility", null ],
          [ "Exploit diversity.", "note_yarp_philosophy.html#philosophy_diversity", null ]
        ] ],
        [ "What exactly is YARP?", "what_is_yarp.html", null ]
      ] ],
      [ "Definition of Yarp terms", "yarp-terms.html", [
        [ "Properties of a YARP network", "yarp-terms.html#term_prop", null ]
      ] ],
      [ "Installation and setup", "yarp_installation.html", [
        [ "Download YARP", "download.html", [
          [ "Source Code", "download.html#download_source_code", null ],
          [ "Binary releases", "download.html#download_binary", null ],
          [ "Previous releases", "download.html#download_previous_releases", null ]
        ] ],
        [ "YARP Dependencies", "dependencies.html", [
          [ "Required Dependencies", "dependencies.html#dependencies_required", [
            [ "The ACE Library", "dependencies.html#dependencies_ace", [
              [ "The general approach to installing ACE", "dependencies.html#dependencies_ace_install", null ],
              [ "Compiling ACE on UNIX", "dependencies.html#dependencies_ace_install_unix", null ],
              [ "Compiling ACE on Windows", "dependencies.html#ace_windows", null ]
            ] ],
            [ "Eigen", "dependencies.html#dependencies_eigen", [
              [ "Linux", "dependencies.html#dependencies_eigen_linux", null ],
              [ "macOS", "dependencies.html#dependencies_eigen_macos", null ],
              [ "Windows", "dependencies.html#dependencies_eigen_windows", null ]
            ] ]
          ] ],
          [ "GUI Dependencies", "dependencies.html#dependencies_gui", [
            [ "Qt5 (Recommended)", "dependencies.html#dependencies_qt5", [
              [ "Linux", "dependencies.html#dependencies_qt5_Linux", [
                [ "Debian/Ubuntu", "dependencies.html#dependencies_qt5_debian_ubuntu", null ],
                [ "Others", "dependencies.html#dependencies_qt5_linux_others", null ]
              ] ],
              [ "Windows", "dependencies.html#dependencies_qt5_windows", null ],
              [ "macOS", "dependencies.html#dependencies_qt5_macos", null ]
            ] ]
          ] ]
        ] ],
        [ "Installing YARP", "installing_yarp.html", [
          [ "Installing YARP on GNU/Linux", "install_yarp_linux.html", [
            [ "Installation on GNU/Linux", "install_yarp_linux.html#install_on_linux", [
              [ "Install from sources", "install_yarp_linux.html#install_linux_from_sources", [
                [ "Required Dependencies", "install_yarp_linux.html#install_required_debian", null ],
                [ "Recommended Dependencies", "install_yarp_linux.html#install_recommended_debian", null ],
                [ "Suggested Dependencies", "install_yarp_linux.html#install_suggested_debian", [
                  [ "Qt5", "install_yarp_linux.html#install_qt5_debian", null ],
                  [ "QCustomPlot", "install_yarp_linux.html#install_qcustomplot_debian", null ]
                ] ],
                [ "Graphviz", "install_yarp_linux.html#install_graphviz_debian", null ],
                [ "Jpeg Library", "install_yarp_linux.html#install_jpeg_debian", null ],
                [ "GStreamer", "install_yarp_linux.html#install_gstreamer_debian", null ],
                [ "Setup your environment", "install_yarp_linux.html#set_up_your_environment_linux", null ]
              ] ]
            ] ]
          ] ],
          [ "Installing YARP on Windows", "install_yarp_windows.html", [
            [ "Installation on Windows", "install_yarp_windows.html#install_on_windows", [
              [ "Install from binaries", "install_yarp_windows.html#install_windows_from_binaries", null ],
              [ "Install from sources", "install_yarp_windows.html#install_windows_from_sources", [
                [ "Getting dependencies", "install_yarp_windows.html#getting_dependencies_windows", null ],
                [ "Setting up development environment", "install_yarp_windows.html#windows_development_environment", [
                  [ "CMake", "install_yarp_windows.html#CMake", null ],
                  [ "GIT", "install_yarp_windows.html#GIT", null ]
                ] ],
                [ "Getting the sources", "install_yarp_windows.html#getting_the_sources_windows", null ],
                [ "Create YARP project files", "install_yarp_windows.html#create_project_files_windows", null ],
                [ "Compile", "install_yarp_windows.html#compile_windows", null ],
                [ "Setup your environment", "install_yarp_windows.html#set_up_your_environment_windows", null ]
              ] ]
            ] ]
          ] ],
          [ "Installing YARP on macOS", "install_yarp_mac.html", [
            [ "Prerequisites installation", "install_yarp_mac.html#install_mac_installation_prerequisites", [
              [ "Installing Xcode", "install_yarp_mac.html#install_mac_Xcode", null ],
              [ "Installing Homebrew", "install_yarp_mac.html#install_mac_homebrew", null ]
            ] ],
            [ "Installing YARP", "install_yarp_mac.html#install_yarp", [
              [ "Installing YARP Dependencies", "install_yarp_mac.html#install_mac_YARP_Dependencies", [
                [ "[Optional]: Installing GDK PIXBUF Dependencies", "install_yarp_mac.html#install_mac_YARP_optional_GDK", null ]
              ] ],
              [ "Download and install", "install_yarp_mac.html#install_mac_YARP", [
                [ "Compile YARP using GNU Makefiles", "install_yarp_mac.html#install_mac_YARP_terminal", null ]
              ] ],
              [ "Compile YARP using Xcode", "install_yarp_mac.html#install_mac_YARP_Xcode", null ],
              [ "Environment variables configuration", "install_yarp_mac.html#environment_configuration", null ]
            ] ],
            [ "Quick YARP run test", "install_yarp_mac.html#quick_test_yarp", null ],
            [ "Check your installation", "check_your_installation.html", [
              [ "Check basic YARP functionalities", "check_your_installation.html#check_basic_functionalities", null ],
              [ "Play a recorded sequence", "check_your_installation.html#sec-play-recorded-sequence", null ]
            ] ]
          ] ],
          [ "Installing YARP on Linux, macOS or Windows with conda", "install_yarp_conda.html", [
            [ "Installation on Linux, macOS or Windows with conda", "install_yarp_conda.html#install_on_conda", [
              [ "Install from binaries", "install_yarp_conda.html#install_conda_from_binaries", null ],
              [ "Install from sources", "install_yarp_conda.html#install_conda_from_sources", [
                [ "Required Dependencies", "install_yarp_conda.html#install_required_conda", null ],
                [ "Compiling YARP", "install_yarp_conda.html#compiling_yarp", null ]
              ] ]
            ] ]
          ] ],
          [ "Check your installation", "check_your_installation.html", [
            [ "Check basic YARP functionalities", "check_your_installation.html#check_basic_functionalities", null ],
            [ "Play a recorded sequence", "check_your_installation.html#sec-play-recorded-sequence", null ]
          ] ]
        ] ],
        [ "YARP Environmental Variables", "yarp_environment.html", [
          [ "Logger and print configuration", "yarp_environment.html#autotoc_md16", null ],
          [ "Directories", "yarp_environment.html#autotoc_md17", null ],
          [ "Robot Configuration", "yarp_environment.html#autotoc_md18", null ],
          [ "UDP Carrier configuration", "yarp_environment.html#autotoc_md19", null ],
          [ "Misc configuration", "yarp_environment.html#autotoc_md20", null ],
          [ "Other", "yarp_environment.html#autotoc_md21", null ],
          [ "Deprecated Environmental Variables", "yarp_environment.html#autotoc_md22", null ],
          [ "Build system", "yarp_environment.html#autotoc_md23", null ]
        ] ],
        [ "Check your installation", "check_your_installation.html", [
          [ "Check basic YARP functionalities", "check_your_installation.html#check_basic_functionalities", null ],
          [ "Play a recorded sequence", "check_your_installation.html#sec-play-recorded-sequence", null ]
        ] ],
        [ "Advanced network settings", "yarp_cluster.html", [
          [ "iperf is your friend", "yarp_cluster.html#yarp_cluster_iperf", null ],
          [ "Checking TCP communication", "yarp_cluster.html#yarp_cluster_tcp", null ],
          [ "Checking UDP communication", "yarp_cluster.html#yarp_cluster_udp", null ],
          [ "Checking multicast communication", "yarp_cluster.html#yarp_cluster_mcast", null ],
          [ "YARP's suggestion", "yarp_cluster.html#yarp_cluster_suggest", null ],
          [ "YARP connection problems", "yarp_cluster.html#yarp_cluster_tweak", null ],
          [ "Relevant source code", "yarp_cluster.html#yarp_cluster_code", null ]
        ] ],
        [ "Docker image for Yarp", "yarp_docker.html", null ]
      ] ],
      [ "First steps with Yarp", "first_steps.html", [
        [ "Using Yarp / compiling examples", "first_steps.html#first_steps_1", null ],
        [ "creating modules / writing configuration files", "first_steps.html#first_steps_2", null ],
        [ "Controlling a robot", "first_steps.html#first_steps_3", null ],
        [ "Other stuff", "first_steps.html#first_steps_4", null ],
        [ "The very first simple example about using yarp", "companion_use.html", [
          [ "YARP companion basics", "companion_use.html#companion_basics", null ],
          [ "YARP companion advanced", "companion_use.html#companion_advanced", null ]
        ] ],
        [ "Some examples", "yarp_code_examples.html", [
          [ "Simple port example", "yarp_code_examples.html#yarp_code_example_simple", [
            [ "simple_sender", "yarp_code_examples.html#yarp_code_example_simple_sender", null ],
            [ "simple_receiver", "yarp_code_examples.html#yarp_code_example_simple_receiver", null ],
            [ "Running the example", "yarp_code_examples.html#yarp_code_example_running", null ]
          ] ],
          [ "Buffered port example", "yarp_code_examples.html#yarp_code_example_buffer", null ]
        ] ],
        [ "Compiling a YARP hello world program", "yarp_cmake_hello.html", null ],
        [ "Using CMake", "using_cmake.html", [
          [ "Hello World Example", "using_cmake.html#using_cmake_basic", null ],
          [ "Out-of-source Builds", "using_cmake.html#using_cmake_outofsource", null ],
          [ "Building a library", "using_cmake.html#using_cmake_library", null ],
          [ "Building a library and program separately", "using_cmake.html#using_cmake_split", null ]
        ] ],
        [ "The RFModule Class", "yarp_rfmodule_tutorial.html", [
          [ "Introduction", "yarp_rfmodule_tutorial.html#yarp_rfmodule_tutorial_intro", null ],
          [ "Code", "yarp_rfmodule_tutorial.html#yarp_rfmodule_tutorial_code", null ]
        ] ],
        [ "YARP config files", "yarp_config_files.html", [
          [ "A minimal config file", "yarp_config_files.html#yarp_config_file_basics", null ],
          [ "Accessing the minimal config file from code", "yarp_config_files.html#yarp_config_file_reading", null ],
          [ "A config file with sections", "yarp_config_files.html#yarp_config_file_add", null ],
          [ "Nesting configuration files", "yarp_config_files.html#yarp_config_file_nesting", null ],
          [ "Section collections", "yarp_config_files.html#yarp_config_file_lists", null ],
          [ "Combining section collections and includes", "yarp_config_files.html#yarp_config_file_includes", null ],
          [ "Combining section collections and directory includes", "yarp_config_files.html#yarp_config_file_dir_includes", null ],
          [ "Comments in config files", "yarp_config_files.html#yarp_config_file_comments", null ],
          [ "Quoting in config files", "yarp_config_files.html#yarp_config_file_quoting", null ],
          [ "Continuing across lines", "yarp_config_files.html#yarp_config_file_continue", null ],
          [ "List syntax", "yarp_config_files.html#yarp_config_list_syntax", null ],
          [ "Expansion of variables", "yarp_config_files.html#yarp_config_file_environment", null ],
          [ "Compatibility with other INI readers", "yarp_config_files.html#yarp_config_file_equals", null ],
          [ "Command line configuration switches", "yarp_config_files.html#yarp_config_command", null ],
          [ "ResourceFinder Tutorials and Specification", "yarp_resource_finder_tutorials.html", [
            [ "YARP data directories", "yarp_data_dirs.html", [
              [ "Rationale", "yarp_data_dirs.html#datafiles_rationale", null ],
              [ "Data directories contents", "yarp_data_dirs.html#datafiles_datadirs", [
                [ "Linux", "yarp_data_dirs.html#datafiles_lin", null ],
                [ "Windows", "yarp_data_dirs.html#datafiles_win", null ],
                [ "MacOS", "yarp_data_dirs.html#datafiles_macos", null ]
              ] ],
              [ "ResourceFinder Search policy", "yarp_data_dirs.html#datafiles_searchpolicy", [
                [ "Contexts and Robots files", "yarp_data_dirs.html#datafiles_contextsrobots", [
                  [ "Shadowing", "yarp_data_dirs.html#datafiles_shadow", null ]
                ] ],
                [ "Plugins Manifest files", "yarp_data_dirs.html#datafiles_plugins", null ],
                [ "Application Deployment files", "yarp_data_dirs.html#datafiles_applications", null ]
              ] ],
              [ "Managing data files: the yarp-config utility", "yarp_data_dirs.html#managing_data_files", null ],
              [ "3rd party packages (for developers)", "yarp_data_dirs.html#datafiles_3rdparty", [
                [ "Installed packages", "yarp_data_dirs.html#datafiles_installedpkgs", null ],
                [ "Extending the search path", "yarp_data_dirs.html#datafiles_extendsearch", null ]
              ] ]
            ] ],
            [ "The ResourceFinder Specification", "resource_finder_spec.html", [
              [ "Directories used by ResourceFinder", "resource_finder_spec.html#autotoc_md26", null ],
              [ "Configuration Files", "resource_finder_spec.html#autotoc_md27", null ],
              [ "Data directories contents", "resource_finder_spec.html#autotoc_md29", [
                [ "Contexts and Robots files", "resource_finder_spec.html#autotoc_md30", null ],
                [ "Plugins Manifest Files", "resource_finder_spec.html#autotoc_md31", null ],
                [ "Application deployment files", "resource_finder_spec.html#autotoc_md32", null ]
              ] ],
              [ "Generation of the search path", "resource_finder_spec.html#autotoc_md33", null ],
              [ "3rd party packages", "resource_finder_spec.html#autotoc_md34", [
                [ "Installed packages", "resource_finder_spec.html#autotoc_md35", [
                  [ "Uninstalled packages", "resource_finder_spec.html#autotoc_md36", null ],
                  [ "Packages that want to keep their stuff in their own data directory", "resource_finder_spec.html#autotoc_md37", null ]
                ] ]
              ] ]
            ] ],
            [ "The ResourceFinder Class (basic)", "yarp_resource_finder_basic.html", [
              [ "Introduction", "yarp_resource_finder_basic.html#rf_basic_intro", null ],
              [ "Discussion", "yarp_resource_finder_basic.html#rf_basic_discussion", null ],
              [ "Code", "yarp_resource_finder_basic.html#rf_basic_code", null ]
            ] ],
            [ "The ResourceFinder Class (advanced)", "yarp_resource_finder_advanced.html", [
              [ "Introduction", "yarp_resource_finder_advanced.html#sec_intro", null ],
              [ "Discussion", "yarp_resource_finder_advanced.html#sec_final-discussion", null ],
              [ "Code", "yarp_resource_finder_advanced.html#sec_code", null ]
            ] ],
            [ "How to install files for the ResourceFinder", "yarp_resource_finder_installation.html", [
              [ "Introduction", "yarp_resource_finder_installation.html#rf_install_intro", null ],
              [ "Files to be installed", "yarp_resource_finder_installation.html#rf_install_files", null ],
              [ "CMake to the rescue", "yarp_resource_finder_installation.html#rf_install_cmake", null ],
              [ "Notes", "yarp_resource_finder_installation.html#rf_install_finalnotes", null ],
              [ "Code", "yarp_resource_finder_installation.html#rf_code", null ]
            ] ]
          ] ]
        ] ],
        [ "YARP data directories", "yarp_data_dirs.html", [
          [ "Rationale", "yarp_data_dirs.html#datafiles_rationale", null ],
          [ "Data directories contents", "yarp_data_dirs.html#datafiles_datadirs", [
            [ "Linux", "yarp_data_dirs.html#datafiles_lin", null ],
            [ "Windows", "yarp_data_dirs.html#datafiles_win", null ],
            [ "MacOS", "yarp_data_dirs.html#datafiles_macos", null ]
          ] ],
          [ "ResourceFinder Search policy", "yarp_data_dirs.html#datafiles_searchpolicy", [
            [ "Contexts and Robots files", "yarp_data_dirs.html#datafiles_contextsrobots", [
              [ "Shadowing", "yarp_data_dirs.html#datafiles_shadow", null ]
            ] ],
            [ "Plugins Manifest files", "yarp_data_dirs.html#datafiles_plugins", null ],
            [ "Application Deployment files", "yarp_data_dirs.html#datafiles_applications", null ]
          ] ],
          [ "Managing data files: the yarp-config utility", "yarp_data_dirs.html#managing_data_files", null ],
          [ "3rd party packages (for developers)", "yarp_data_dirs.html#datafiles_3rdparty", [
            [ "Installed packages", "yarp_data_dirs.html#datafiles_installedpkgs", null ],
            [ "Extending the search path", "yarp_data_dirs.html#datafiles_extendsearch", null ]
          ] ]
        ] ],
        [ "ResourceFinder Tutorials and Specification", "yarp_resource_finder_tutorials.html", [
          [ "YARP data directories", "yarp_data_dirs.html", [
            [ "Rationale", "yarp_data_dirs.html#datafiles_rationale", null ],
            [ "Data directories contents", "yarp_data_dirs.html#datafiles_datadirs", [
              [ "Linux", "yarp_data_dirs.html#datafiles_lin", null ],
              [ "Windows", "yarp_data_dirs.html#datafiles_win", null ],
              [ "MacOS", "yarp_data_dirs.html#datafiles_macos", null ]
            ] ],
            [ "ResourceFinder Search policy", "yarp_data_dirs.html#datafiles_searchpolicy", [
              [ "Contexts and Robots files", "yarp_data_dirs.html#datafiles_contextsrobots", [
                [ "Shadowing", "yarp_data_dirs.html#datafiles_shadow", null ]
              ] ],
              [ "Plugins Manifest files", "yarp_data_dirs.html#datafiles_plugins", null ],
              [ "Application Deployment files", "yarp_data_dirs.html#datafiles_applications", null ]
            ] ],
            [ "Managing data files: the yarp-config utility", "yarp_data_dirs.html#managing_data_files", null ],
            [ "3rd party packages (for developers)", "yarp_data_dirs.html#datafiles_3rdparty", [
              [ "Installed packages", "yarp_data_dirs.html#datafiles_installedpkgs", null ],
              [ "Extending the search path", "yarp_data_dirs.html#datafiles_extendsearch", null ]
            ] ]
          ] ],
          [ "The ResourceFinder Specification", "resource_finder_spec.html", [
            [ "Directories used by ResourceFinder", "resource_finder_spec.html#autotoc_md26", null ],
            [ "Configuration Files", "resource_finder_spec.html#autotoc_md27", null ],
            [ "Data directories contents", "resource_finder_spec.html#autotoc_md29", [
              [ "Contexts and Robots files", "resource_finder_spec.html#autotoc_md30", null ],
              [ "Plugins Manifest Files", "resource_finder_spec.html#autotoc_md31", null ],
              [ "Application deployment files", "resource_finder_spec.html#autotoc_md32", null ]
            ] ],
            [ "Generation of the search path", "resource_finder_spec.html#autotoc_md33", null ],
            [ "3rd party packages", "resource_finder_spec.html#autotoc_md34", [
              [ "Installed packages", "resource_finder_spec.html#autotoc_md35", [
                [ "Uninstalled packages", "resource_finder_spec.html#autotoc_md36", null ],
                [ "Packages that want to keep their stuff in their own data directory", "resource_finder_spec.html#autotoc_md37", null ]
              ] ]
            ] ]
          ] ],
          [ "The ResourceFinder Class (basic)", "yarp_resource_finder_basic.html", [
            [ "Introduction", "yarp_resource_finder_basic.html#rf_basic_intro", null ],
            [ "Discussion", "yarp_resource_finder_basic.html#rf_basic_discussion", null ],
            [ "Code", "yarp_resource_finder_basic.html#rf_basic_code", null ]
          ] ],
          [ "The ResourceFinder Class (advanced)", "yarp_resource_finder_advanced.html", [
            [ "Introduction", "yarp_resource_finder_advanced.html#sec_intro", null ],
            [ "Discussion", "yarp_resource_finder_advanced.html#sec_final-discussion", null ],
            [ "Code", "yarp_resource_finder_advanced.html#sec_code", null ]
          ] ],
          [ "How to install files for the ResourceFinder", "yarp_resource_finder_installation.html", [
            [ "Introduction", "yarp_resource_finder_installation.html#rf_install_intro", null ],
            [ "Files to be installed", "yarp_resource_finder_installation.html#rf_install_files", null ],
            [ "CMake to the rescue", "yarp_resource_finder_installation.html#rf_install_cmake", null ],
            [ "Notes", "yarp_resource_finder_installation.html#rf_install_finalnotes", null ],
            [ "Code", "yarp_resource_finder_installation.html#rf_code", null ]
          ] ]
        ] ],
        [ "Configuring your external build", "yarp_external_build.html", [
          [ "Install data files inside directories specific for your project", "yarp_external_build.html#data-files-inside-specific-directories", null ]
        ] ],
        [ "The YARP motor control interfaces", "yarp_motor_control.html", [
          [ "Motor control.", "yarp_motor_control.html#yarp_motorcontrol_base", null ]
        ] ],
        [ "Standard data representation format", "data_rep.html", [
          [ "The NetType data-types", "data_rep.html#data_rep_base", null ],
          [ "Binary format", "data_rep.html#data_rep_bin", null ],
          [ "Text format", "data_rep.html#data_rep_text", null ],
          [ "Examples", "data_rep.html#data_rep_mapping", null ],
          [ "In practice", "data_rep.html#data_rep_code", [
            [ "Command-line mapping", "data_rep.html#data_rep_code_cmd", null ],
            [ "Configuration-file mapping", "data_rep.html#data_rep_code_config", null ]
          ] ]
        ] ]
      ] ],
      [ "Ports and connections", "yarp_ports_documentation.html", [
        [ "Getting Started with YARP Ports", "note_ports.html", [
          [ "A network of ports", "note_ports.html#note_ports_network", null ],
          [ "A worked example", "note_ports.html#note_ports_example", null ],
          [ "Taking a closer look", "note_ports.html#note_ports_closer", null ]
        ] ],
        [ "Port Power, Going Further with Ports", "port_expert.html", [
          [ "Streaming messages", "port_expert.html#port_expert_basic", null ],
          [ "Decoupling sender/receiver timing", "port_expert.html#port_expert_timing", null ],
          [ "Polling ports", "port_expert.html#port_expert_polling", null ],
          [ "Getting a callback", "port_expert.html#port_expert_callbacks", null ],
          [ "Getting replies", "port_expert.html#port_expert_reply", null ],
          [ "Datatypes", "port_expert.html#port_expert_data", null ],
          [ "Carriers", "port_expert.html#port_expert_carriers", null ]
        ] ],
        [ "Specialized RPC ports", "rpc_ports.html", [
          [ "RPC using regular YARP ports", "rpc_ports.html#rpc_ports_basics", null ],
          [ "RPC using specialized YARP ports", "rpc_ports.html#rpc_ports_special", null ],
          [ "Monitoring RPC communication", "rpc_ports.html#rpc_ports_sniffing", null ]
        ] ],
        [ "Persistent connections", "persistent_connections.html", [
          [ "An example of a persistent connection", "persistent_connections.html#persistent_connections_example", null ],
          [ "Listing persistent connections", "persistent_connections.html#persistent_connections_list", null ],
          [ "Getting rid of a persistent connection", "persistent_connections.html#persistent_connections_remove", null ],
          [ "Persistence via topics", "persistent_connections.html#persistent_connections_topics", null ],
          [ "Listing topics", "persistent_connections.html#persistent_connections_topics_list", null ],
          [ "Removing topics", "persistent_connections.html#persistent_connections_topics_remove", null ],
          [ "Using persistent connections from code", "persistent_connections.html#persistent_connections_code", null ]
        ] ],
        [ "The administrative interface to YARP ports", "port_admin.html", [
          [ "help", "port_admin.html#port_admin_help", null ],
          [ "addConnection", "port_admin.html#port_admin_add", null ],
          [ "delConnection", "port_admin.html#port_admin_del", null ],
          [ "listConnectionsIn / listConnectionsOut / getConnectionInfoIn / getConnectionInfoOut", "port_admin.html#port_admin_list", null ],
          [ "getAdminProtocolVersion", "port_admin.html#port_admin_ver", null ],
          [ "attachPortmonitorIn / attachPortmonitorOut / detachPortmonitorIn / detachPortmonitorOut", "port_admin.html#port_admin_portmonitor", null ],
          [ "setPortmonitorParamsIn / setPortmonitorParamsOut / getPortmonitorParamsIn / getPortmonitorParamsOut", "port_admin.html#port_admin_portmonitor_params", null ],
          [ "setConnectionParamsIn / setConnectionParamsOut / getConnectionParamsIn / getConnectionParamsOut", "port_admin.html#port_admin_connection_params", null ],
          [ "getPortInfo", "port_admin.html#port_admin_info", null ],
          [ "getConnectionQosIn / getConnectionQosOut / setConnectionQosIn / setConnectionQosOut / setProcessScheduling", "port_admin.html#port_admin_qos", null ]
        ] ],
        [ "YARP port authentication", "yarp_port_auth.html", [
          [ "How to use the port authentication mechanism", "yarp_port_auth.html#yarp_port_auth_usage", null ],
          [ "Remarks", "yarp_port_auth.html#yarp_port_auth_remarks", null ],
          [ "Final note", "yarp_port_auth.html#yarp_port_auth_final", null ]
        ] ],
        [ "Channel Prioritization", "channelprioritization.html", [
          [ "Contents", "channelprioritization.html#content", null ],
          [ "Why channel prioritization?", "channelprioritization.html#why", null ],
          [ "How does prioritization work?", "channelprioritization.html#how", null ],
          [ "An example", "channelprioritization.html#example", null ]
        ] ],
        [ "Buffering Policies in YARP", "yarp_buffering.html", [
          [ "Life-cycle: writing to a port", "yarp_buffering.html#s_buffering_writing", null ],
          [ "Life-cycle: reading from a port", "yarp_buffering.html#s_buffering_reading", null ],
          [ "Getting Started with YARP Ports", "note_ports.html", [
            [ "A network of ports", "note_ports.html#note_ports_network", null ],
            [ "A worked example", "note_ports.html#note_ports_example", null ],
            [ "Taking a closer look", "note_ports.html#note_ports_closer", null ]
          ] ],
          [ "Port Power, Going Further with Ports", "port_expert.html", [
            [ "Streaming messages", "port_expert.html#port_expert_basic", null ],
            [ "Decoupling sender/receiver timing", "port_expert.html#port_expert_timing", null ],
            [ "Polling ports", "port_expert.html#port_expert_polling", null ],
            [ "Getting a callback", "port_expert.html#port_expert_callbacks", null ],
            [ "Getting replies", "port_expert.html#port_expert_reply", null ],
            [ "Datatypes", "port_expert.html#port_expert_data", null ],
            [ "Carriers", "port_expert.html#port_expert_carriers", null ]
          ] ]
        ] ],
        [ "YARP ports from your browser", "yarp_http.html", [
          [ "Index page", "yarp_http.html#yarp_http_index", null ],
          [ "Sending data", "yarp_http.html#yarp_http_data", null ],
          [ "Receiving (low-bandwidth) data", "yarp_http.html#yarp_http_recv", null ],
          [ "Viewing images in a browser", "yarp_http.html#yarp_http_recv_images", null ],
          [ "Custom content", "yarp_http.html#yarp_http_custom", null ]
        ] ]
      ] ],
      [ "The name server protocol", "name_server.html", [
        [ "The name server is just another Port", "name_server.html#name_server_port", null ],
        [ "What the name server stores", "name_server.html#name_server_content", null ],
        [ "The nameserver commands", "name_server.html#all_yarpserver_commands", [
          [ "query", "name_server.html#protocol_name_query", null ],
          [ "register", "name_server.html#protocol_name_register", null ],
          [ "unregister", "name_server.html#protocol_name_unregister", null ],
          [ "list", "name_server.html#protocol_name_list", null ],
          [ "set", "name_server.html#protocol_name_set", null ],
          [ "get", "name_server.html#protocol_name_get", null ],
          [ "check", "name_server.html#protocol_name_check", null ],
          [ "route", "name_server.html#protocol_name_route", null ],
          [ "bot query", "name_server.html#protocol_name_bot_query", null ],
          [ "bot list", "name_server.html#protocol_name_bot_list", null ]
        ] ],
        [ "Finding the name server", "name_server.html#name_server_discovery", null ],
        [ "Name server namespaces", "name_server.html#name_server_namespaces", null ],
        [ "An older name server protocol", "name_server.html#name_server_history", null ],
        [ "Additional infos", "name_server.html#additional_info_namserver", null ],
        [ "Port and connection protocols", "yarp_protocol.html", [
          [ "The connection protocol", "yarp_protocol.html#yarp_connection_protocol", [
            [ "Connection phases", "yarp_protocol.html#connection_phases", null ],
            [ "The \"tcp\" carrier", "yarp_protocol.html#carrier_tcp", null ],
            [ "The \"udp\" carrier", "yarp_protocol.html#carrier_udp", null ],
            [ "The \"mcast\" carrier", "yarp_protocol.html#carrier_mcast", null ],
            [ "The \"text\" carrier", "yarp_protocol.html#carrier_text", null ],
            [ "The \"shmem\" carrier", "yarp_protocol.html#proto_shmem", null ],
            [ "The \"local\" carrier", "yarp_protocol.html#carrier_local", null ],
            [ "Known protocol specifiers", "yarp_protocol.html#carrier_known", null ]
          ] ],
          [ "Port commands", "yarp_protocol.html#yarp_protocol_port", null ],
          [ "YARP URIs", "yarp_protocol.html#yarp_uri", null ],
          [ "Carriers supported", "yarp_protocol.html#yarp_carriers", null ],
          [ "Manually interacting with ports", "yarp_protocol.html#note_manually", null ]
        ] ],
        [ "Using YARP without a name server", "yarp_without_nameserver.html", null ],
        [ "YARP without YARP", "yarp_without_yarp.html", [
          [ "Test scenario", "yarp_without_yarp.html#yarp_without_yarp_test", null ],
          [ "Talking to a Port", "yarp_without_yarp.html#yarp_without_yarp_begin", null ],
          [ "Talking to a Port's owner", "yarp_without_yarp.html#yarp_without_yarp_owner", null ],
          [ "Writing commands from code", "yarp_without_yarp.html#yarp_without_yarp_python_rpc", null ],
          [ "Listening to a Port's owner", "yarp_without_yarp.html#yarp_without_yarp_listening", null ],
          [ "Talking to the name server", "yarp_without_yarp.html#yarp_without_yarp_name", null ],
          [ "Binary messages", "yarp_without_yarp.html#yarp_without_yarp_binary", null ]
        ] ]
      ] ],
      [ "Using IDLs in Yarp (and also ROS)", "idls.html", [
        [ "List of IDLs (Interface Description Languages) used in YARP", "idls.html#idls_list", null ],
        [ "Thrift", "idl_thrift.html", [
          [ "Thrift IDL in YARP tutorials", "idl_thrift.html#idl_thrift_tutorials", null ],
          [ "Thrift IDL in YARP: writing a portable", "thrift_tutorial_portable.html", [
            [ "Introduction", "thrift_tutorial_portable.html#thrift_tutorial_portable_intro", null ],
            [ "Thrift definition for <tt>SharedData</tt>", "thrift_tutorial_portable.html#thrift_tutorial_portable_thirft", null ],
            [ "Code", "thrift_tutorial_portable.html#thrift_tutorial_portable_code", null ],
            [ "Using CMake", "thrift_tutorial_portable.html#thrift_tutorial_portable_using_cmake", null ],
            [ "Related Tutorials", "thrift_tutorial_portable.html#thrift_tutorial_portable_related_tutorials", null ]
          ] ],
          [ "Thrift IDL in YARP: simple tutorial", "thrift_tutorial_simple.html", [
            [ "Introduction", "thrift_tutorial_simple.html#thrift_tutorial_simple_intro", null ],
            [ "Step One: Interface Definition", "thrift_tutorial_simple.html#thrift_tutorial_simple_thriftfile", null ],
            [ "Step Two: Source code generation", "thrift_tutorial_simple.html#sec_generation", null ],
            [ "Step Three: Interface Implementation", "thrift_tutorial_simple.html#thrift_tutorial_simple_server", null ],
            [ "Client use", "thrift_tutorial_simple.html#thrift_tutorial_simple_client", null ],
            [ "Implementing the server as a RFModule", "thrift_tutorial_simple.html#thrift_tutorial_simple_module", null ],
            [ "Complete example", "thrift_tutorial_simple.html#thrift_tutorial_simple_completex", null ]
          ] ],
          [ "Thrift IDL in YARP: advanced tutorial", "thrift_tutorial.html", [
            [ "Introduction", "thrift_tutorial.html#thrift_tutorial_intro", null ],
            [ "Language Reference", "thrift_tutorial.html#thrift_tutorial_language", [
              [ "Base Types", "thrift_tutorial.html#thrift_tutorial_subs_basetypes", null ],
              [ "Containers", "thrift_tutorial.html#thrift_tutorial_subs_containers", null ],
              [ "Structs", "thrift_tutorial.html#thrift_tutorial_subs_structs", null ],
              [ "Typedefs", "thrift_tutorial.html#thrift_tutorial_subs_typedef", null ],
              [ "Constants", "thrift_tutorial.html#thrift_tutorial_subs_const", null ],
              [ "Enums", "thrift_tutorial.html#thrift_tutorial_subs_enums", null ],
              [ "Namespaces", "thrift_tutorial.html#thrift_tutorial_subs_namespace", null ],
              [ "Includes", "thrift_tutorial.html#thrift_tutorial_subs_include", null ],
              [ "Services", "thrift_tutorial.html#thrift_tutorial_subs_services", null ],
              [ "Comments", "thrift_tutorial.html#thrift_tutorial_subs_comments", null ],
              [ "Code generation", "thrift_tutorial.html#thrift_tutorial_codegen", null ]
            ] ],
            [ "Server implementation", "thrift_tutorial.html#thrift_tutorial_server", null ],
            [ "Client Use", "thrift_tutorial.html#thrift_tutorial_client", null ],
            [ "Complete example", "thrift_tutorial.html#thrift_tutorial_completex", null ]
          ] ],
          [ "Thrift IDL in YARP: editing structures remotely", "thrift_editor.html", null ],
          [ "Thrift IDL in YARP: monitoring a connection", "thrift_monitor.html", [
            [ "Using thrift client", "thrift_monitor.html#autotoc_md24", null ],
            [ "Using yarp rpc or custom clients", "thrift_monitor.html#autotoc_md25", null ]
          ] ]
        ] ]
      ] ],
      [ "Logging with YARP", "yarp_logging.html", [
        [ "Log Levels", "yarp_logging.html#yarplog_levels", null ],
        [ "Generic Macros", "yarp_logging.html#yarplog_generic_macros", null ],
        [ "Components", "yarp_logging.html#yarplog_components", null ],
        [ "Id", "yarp_logging.html#yarplog_Id", null ],
        [ "External timestamp", "yarp_logging.html#yarplog_external_timestamp", null ],
        [ "Limited Macros", "yarp_logging.html#yarplog_limited_macros", null ],
        [ "Assert", "yarp_logging.html#yarplog_assert", null ],
        [ "Configuration", "yarp_logging.html#yarplog_configuration", null ],
        [ "Advanced", "yarp_logging.html#yarplog_advanced", null ],
        [ "Recommendations", "yarp_logging.html#yarplog_recomm", null ]
      ] ],
      [ "Using YARP from python, java, C#, and other languages", "yarp_swig.html", [
        [ "Overview of steps needed", "yarp_swig.html#yarp_swig_install", null ],
        [ "Installing SWIG on Linux", "yarp_swig.html#yarp_swig_linux", null ],
        [ "Installing SWIG on OSX", "yarp_swig.html#yarp_swig_osx", null ],
        [ "Installing SWIG on Windows", "yarp_swig.html#yarp_swig_windows", null ],
        [ "YARP for Java", "yarp_swig.html#yarp_swig_java", null ],
        [ "YARP for Python", "yarp_swig.html#yarp_swig_python", null ],
        [ "YARP for Matlab", "yarp_swig.html#yarp_swig_matlab", null ],
        [ "YARP for Octave", "yarp_swig.html#yarp_swig_octave", null ],
        [ "YARP for Lua", "yarp_swig.html#yarp_swig_lua", null ],
        [ "YARP for Perl5", "yarp_swig.html#yarp_swig_perl", null ],
        [ "Configuring YARP language bindings", "yarp_swig.html#yarp_swig_configure", [
          [ "Configure bindings while compiling YARP", "yarp_swig.html#yarp_swig_configure_main_build", null ],
          [ "Configure bindings to build separately from YARP", "yarp_swig.html#yarp_swig_configure_separate_build", null ],
          [ "Configuration troubleshooting", "yarp_swig.html#yarp_swig_configure_troubleshooting", null ]
        ] ],
        [ "Compiling YARP language bindings", "yarp_swig.html#yarp_swig_compile", null ],
        [ "Running programs that use the YARP language bindings", "yarp_swig.html#yarp_swig_run", null ],
        [ "Available classes and methods", "yarp_swig.html#yarp_swig_api", null ]
      ] ],
      [ "Tutorials", "yarp-tutorials.html", [
        [ "Yarp Tutorials", "yarp-tutorials.html#YARPTutorials", null ],
        [ "Using YARP and CMake in your projects:", "yarp-tutorials.html#tutorial_cmake", null ],
        [ "Using YARP ports for communication:", "yarp-tutorials.html#tutorial_ports", null ],
        [ "Make sure you understand how to control YARP buffering policies the life-cycle of messages:", "yarp-tutorials.html#tutorial_buffering", null ],
        [ "How to write a standard module, search and install configuration files:", "yarp-tutorials.html#tutorial_rfmodule", null ],
        [ "Using the Thrift IDL to define data types and interfaces:", "yarp-tutorials.html#tutorial_thrift", null ],
        [ "Using YARP devices:", "yarp-tutorials.html#tutorial_devices", null ],
        [ "More software tutorials:", "yarp-tutorials.html#tutorial_other", null ],
        [ "Communication protocol details:", "yarp-tutorials.html#tutorial_protocols", null ],
        [ "YARP implementation:", "yarp-tutorials.html#tutorial_implementations", null ],
        [ "Yarp GUIs/Apps Tutorials", "yarp-tutorials.html#YarpGUIsTutorials", null ]
      ] ],
      [ "Robot Testing Framework (and plugins)", "robottestingframework_plugins.html", [
        [ "Compilation and installation", "robottestingframework_plugins.html#autotoc_md64", null ],
        [ "Available plugins", "robottestingframework_plugins.html#autotoc_md65", null ]
      ] ],
      [ "Extending Yarp: A trip through the guts of YARP", "yarp_guts.html", [
        [ "Behind the facade", "yarp_guts.html#yarp_guts_facade", null ],
        [ "Summary of important implementation classes", "yarp_guts.html#yarp_guts_summary", null ],
        [ "Port creation", "yarp_guts.html#yarp_guts_create", null ],
        [ "Connection creation", "yarp_guts.html#yarp_guts_connect", null ],
        [ "Multicast elections", "yarp_guts.html#yarp_guts_mcast", null ]
      ] ],
      [ "YARP Logos", "yarp_logos.html", null ],
      [ "Yarp Doxygen Documentation", "writing_documentation.html", [
        [ "code documentation", "writing_documentation.html#code_doc", null ],
        [ "non-code documentation", "writing_documentation.html#non-code_doc", null ]
      ] ],
      [ "Ominous but Enigmatic Warning", "warning.html", null ],
      [ "YARP <yarp-4.1.0> (2026-12-15)", "yarp_4_1_0.html", [
        [ "YARP <yarp-4.1.0> Release Notes", "yarp_4_1_0.html#autotoc_md1184", [
          [ "Important Changes", "yarp_4_1_0.html#autotoc_md1185", [
            [ "Breaking changes", "yarp_4_1_0.html#autotoc_md1186", null ],
            [ "libYARP_profiler", "yarp_4_1_0.html#autotoc_md1187", null ],
            [ "libYARP_os", "yarp_4_1_0.html#autotoc_md1188", null ],
            [ "libYARP_sig", "yarp_4_1_0.html#autotoc_md1189", null ],
            [ "libYARP_math", "yarp_4_1_0.html#autotoc_md1190", null ],
            [ "libYARP_dev", "yarp_4_1_0.html#autotoc_md1191", null ],
            [ "libYARP_serversql", "yarp_4_1_0.html#autotoc_md1192", null ],
            [ "libYARP_manager", "yarp_4_1_0.html#autotoc_md1193", null ],
            [ "yarpmanager", "yarp_4_1_0.html#autotoc_md1194", null ],
            [ "thrift generator", "yarp_4_1_0.html#autotoc_md1195", null ],
            [ "devices", "yarp_4_1_0.html#autotoc_md1196", [
              [ "<tt>JoypadControl_nws_yarp</tt>", "yarp_4_1_0.html#autotoc_md1197", null ]
            ] ],
            [ "carriers", "yarp_4_1_0.html#autotoc_md1198", [
              [ "shmem", "yarp_4_1_0.html#autotoc_md1199", null ]
            ] ],
            [ "Commands", "yarp_4_1_0.html#autotoc_md1200", null ],
            [ "GUIs", "yarp_4_1_0.html#autotoc_md1201", [
              [ "<tt>yarpmanager</tt>", "yarp_4_1_0.html#autotoc_md1202", null ]
            ] ],
            [ "bindings", "yarp_4_1_0.html#autotoc_md1203", null ],
            [ "Build system", "yarp_4_1_0.html#autotoc_md1204", null ],
            [ "Github workflows", "yarp_4_1_0.html#autotoc_md1205", null ]
          ] ],
          [ "Contributors", "yarp_4_1_0.html#autotoc_md1206", null ]
        ] ]
      ] ],
      [ "YARP ChangeLog", "changelog.html", [
        [ "YARP 4.0 Series", "changelog.html#yarp_4_0_series", null ],
        [ "YARP 3.12 Series", "changelog.html#yarp_3_12_series", null ],
        [ "YARP 3.11 Series", "changelog.html#yarp_3_11_series", null ],
        [ "YARP 3.10 Series", "changelog.html#yarp_3_10_series", null ],
        [ "YARP 3.9 Series", "changelog.html#yarp_3_9_series", null ],
        [ "YARP 3.8 Series", "changelog.html#yarp_3_8_series", null ],
        [ "YARP 3.7 Series", "changelog.html#yarp_3_7_series", null ],
        [ "YARP 3.6 Series", "changelog.html#yarp_3_6_series", null ],
        [ "YARP 3.5 Series", "changelog.html#yarp_3_5_series", null ],
        [ "YARP 3.4 Series", "changelog.html#yarp_3_4_series", null ],
        [ "YARP 3.3 Series", "changelog.html#yarp_3_3_series", null ],
        [ "YARP 3.2 Series", "changelog.html#yarp_3_2_series", null ],
        [ "YARP 3.1 Series", "changelog.html#yarp_3_1_series", null ],
        [ "YARP 3.0 Series", "changelog.html#yarp_3_0_series", null ],
        [ "YARP 2.3.72 Series", "changelog.html#yarp_2_3_72_series", null ],
        [ "YARP 2.3.70 Series", "changelog.html#yarp_2_3_70_series", null ],
        [ "YARP 2.3.68 Series", "changelog.html#yarp_2_3_68_series", null ],
        [ "YARP 2.3.66 Series", "changelog.html#yarp_2_3_66_series", null ],
        [ "YARP 2.3.65 Series", "changelog.html#yarp_2_3_65_series", null ],
        [ "Older YARP Releases", "changelog.html#yarp_older_releases", null ],
        [ "YARP 4.0.2 (2026-11-10)", "v4_0_2.html", [
          [ "YARP 4.0.2 Release Notes", "v4_0_2.html#autotoc_md1174", [
            [ "Build system", "v4_0_2.html#autotoc_md1181", null ],
            [ "CI", "v4_0_2.html#autotoc_md1182", null ],
            [ "Contributors", "v4_0_2.html#autotoc_md1183", null ]
          ] ]
        ] ],
        [ "YARP 4.0.1 (2026-09-07)", "v4_0_1.html", [
          [ "YARP 4.0.1 Release Notes", "v4_0_1.html#autotoc_md1167", [
            [ "CI", "v4_0_1.html#autotoc_md1170", null ],
            [ "Commands", "v4_0_1.html#autotoc_md1171", [
              [ "libYARP_dev", "v4_0_1.html#autotoc_md1168", null ],
              [ "libYARP_os", "v4_0_1.html#autotoc_md1169", null ],
              [ "<tt>yarpidl_thrift</tt>", "v4_0_1.html#autotoc_md1172", null ]
            ] ],
            [ "Contributors", "v4_0_1.html#autotoc_md1173", null ]
          ] ]
        ] ],
        [ "YARP 3.12.3 (2026-07-15)", "v3_12_3.html", [
          [ "YARP 3.12.3 Release Notes", "v3_12_3.html#autotoc_md529", [
            [ "libYARP_sig", "v3_12_3.html#autotoc_md530", null ],
            [ "libYARP_dev", "v3_12_3.html#autotoc_md531", null ],
            [ "libYARP_os", "v3_12_3.html#autotoc_md532", null ],
            [ "devices", "v3_12_3.html#autotoc_md533", null ],
            [ "Bindings", "v3_12_3.html#autotoc_md534", null ],
            [ "Commands", "v3_12_3.html#autotoc_md535", [
              [ "<tt>yarpAudioPlayer</tt>", "v3_12_3.html#autotoc_md536", null ],
              [ "<tt>yarprobotinterface</tt>", "v3_12_3.html#autotoc_md537", null ]
            ] ],
            [ "GUIs", "v3_12_3.html#autotoc_md538", [
              [ "<tt>yarpmanager</tt>", "v3_12_3.html#autotoc_md539", null ]
            ] ],
            [ "Contributors", "v3_12_3.html#autotoc_md540", null ]
          ] ]
        ] ],
        [ "YARP 3.12.2 (2025-12-10)", "v3_12_2.html", [
          [ "YARP 3.12.2 Release Notes", "v3_12_2.html#autotoc_md519", [
            [ "libYARP_dev", "v3_12_2.html#autotoc_md520", null ],
            [ "Devices", "v3_12_2.html#autotoc_md521", [
              [ "MultipleAnalogSensorsRemapper", "v3_12_2.html#autotoc_md522", null ]
            ] ],
            [ "Tests", "v3_12_2.html#autotoc_md523", null ],
            [ "Commands", "v3_12_2.html#autotoc_md524", [
              [ "<tt>yarpActionsPlayer</tt>", "v3_12_2.html#autotoc_md525", null ]
            ] ],
            [ "Bindings", "v3_12_2.html#autotoc_md526", null ],
            [ "Other", "v3_12_2.html#autotoc_md527", null ],
            [ "Contributors", "v3_12_2.html#autotoc_md528", null ]
          ] ]
        ] ],
        [ "YARP 3.12.1 (2025-08-26)", "v3_12_1.html", [
          [ "YARP 3.12.1 Release Notes", "v3_12_1.html#autotoc_md496", [
            [ "New Features", "v3_12_1.html#autotoc_md497", [
              [ "yarpRerun", "v3_12_1.html#autotoc_md498", null ],
              [ "yarpRobotDescriptionInfo", "v3_12_1.html#autotoc_md499", null ],
              [ "Library", "v3_12_1.html#autotoc_md500", [
                [ "<tt>libYARP_os</tt>", "v3_12_1.html#autotoc_md501", null ]
              ] ],
              [ "Portmonitor", "v3_12_1.html#autotoc_md502", [
                [ "<tt>libYARP_dev</tt>", "v3_12_1.html#autotoc_md503", null ]
              ] ]
            ] ],
            [ "Fixes", "v3_12_1.html#autotoc_md504", [
              [ "Bindings", "v3_12_1.html#autotoc_md505", null ],
              [ "Executables", "v3_12_1.html#autotoc_md506", null ],
              [ "GUIs", "v3_12_1.html#autotoc_md507", [
                [ "yarpmotorgui", "v3_12_1.html#autotoc_md508", null ]
              ] ],
              [ "Devices", "v3_12_1.html#autotoc_md509", null ],
              [ "Library", "v3_12_1.html#autotoc_md510", [
                [ "<tt>libYARP_os</tt>", "v3_12_1.html#autotoc_md511", null ],
                [ "<tt>libYARP_robotinterface</tt>", "v3_12_1.html#autotoc_md512", null ]
              ] ]
            ] ],
            [ "Breaking Changes", "v3_12_1.html#autotoc_md513", [
              [ "GUIs", "v3_12_1.html#autotoc_md514", [
                [ "yarpmotorgui", "v3_12_1.html#autotoc_md515", null ]
              ] ],
              [ "Library", "v3_12_1.html#autotoc_md516", [
                [ "<tt>libYARP_dev</tt>", "v3_12_1.html#autotoc_md517", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_12_1.html#autotoc_md518", null ]
          ] ]
        ] ],
        [ "YARP 3.12.0 (2025-06-04)", "v3_12_0.html", [
          [ "YARP 3.12.0 Release Notes", "v3_12_0.html#autotoc_md483", [
            [ "New Features", "v3_12_0.html#autotoc_md484", [
              [ "Thrift", "v3_12_0.html#autotoc_md485", null ],
              [ "Library", "v3_12_0.html#autotoc_md486", [
                [ "<tt>libYARP_os</tt>", "v3_12_0.html#autotoc_md487", null ]
              ] ],
              [ "Devices", "v3_12_0.html#autotoc_md488", null ],
              [ "yarprobotinterface", "v3_12_0.html#autotoc_md489", null ],
              [ "yarpmotorgui", "v3_12_0.html#autotoc_md490", null ]
            ] ],
            [ "Breaking Changes", "v3_12_0.html#autotoc_md491", [
              [ "Devices", "v3_12_0.html#autotoc_md493", null ]
            ] ],
            [ "Other", "v3_12_0.html#autotoc_md494", null ],
            [ "Contributors", "v3_12_0.html#autotoc_md495", null ]
          ] ]
        ] ],
        [ "YARP 3.11.2 (2025-02-28)", "v3_11_2.html", [
          [ "YARP 3.11.2 Release Notes", "v3_11_2.html#autotoc_md478", [
            [ "Fixes", "v3_11_2.html#autotoc_md479", [
              [ "GUIs", "v3_11_2.html#autotoc_md480", [
                [ "<tt>YarpDataplayer</tt>", "v3_11_2.html#autotoc_md481", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_11_2.html#autotoc_md482", null ]
          ] ]
        ] ],
        [ "YARP 3.11.1 (2025-02-23)", "v3_11_1.html", [
          [ "YARP 3.11.1 Release Notes", "v3_11_1.html#autotoc_md474", [
            [ "Changes", "v3_11_1.html#autotoc_md475", [
              [ "Compiler features", "v3_11_1.html#autotoc_md476", null ]
            ] ],
            [ "Contributors", "v3_11_1.html#autotoc_md477", null ]
          ] ]
        ] ],
        [ "YARP 3.11.0 (2025-02-18)", "v3_11_0.html", [
          [ "YARP 3.11.0 Release Notes", "v3_11_0.html#autotoc_md455", [
            [ "Breaking Changes", "v3_11_0.html#autotoc_md456", [
              [ "Library", "v3_11_0.html#autotoc_md457", [
                [ "<tt>libYARP_dev</tt>", "v3_11_0.html#autotoc_md458", null ]
              ] ],
              [ "Tests", "v3_11_0.html#autotoc_md459", null ],
              [ "Compiler features", "v3_11_0.html#autotoc_md460", null ]
            ] ],
            [ "Fixes", "v3_11_0.html#autotoc_md461", null ],
            [ "New Features", "v3_11_0.html#autotoc_md462", [
              [ "devices", "v3_11_0.html#autotoc_md463", [
                [ "multiplenalogsensorremapper", "v3_11_0.html#autotoc_md464", null ]
              ] ],
              [ "GUIs", "v3_11_0.html#autotoc_md465", [
                [ "<tt>yarpopencvdisplay</tt>", "v3_11_0.html#autotoc_md466", null ],
                [ "<tt>yarpmanager</tt>", "v3_11_0.html#autotoc_md467", null ]
              ] ],
              [ "Libraries", "v3_11_0.html#autotoc_md468", [
                [ "<tt>libYARP_sig</tt>", "v3_11_0.html#autotoc_md469", null ],
                [ "<tt>libYARP_dev</tt>", "v3_11_0.html#autotoc_md470", null ],
                [ "<tt>devices</tt>", "v3_11_0.html#autotoc_md471", null ]
              ] ],
              [ "Other", "v3_11_0.html#autotoc_md472", null ]
            ] ],
            [ "Contributors", "v3_11_0.html#autotoc_md473", null ]
          ] ]
        ] ],
        [ "YARP 3.10.1 (2024-11-26)", "v3_10_1.html", [
          [ "YARP 3.10.1 Release Notes", "v3_10_1.html#autotoc_md451", [
            [ "Fixes", "v3_10_1.html#autotoc_md452", [
              [ "<tt>bindings</tt>", "v3_10_1.html#autotoc_md453", null ]
            ] ],
            [ "Contributors", "v3_10_1.html#autotoc_md454", null ]
          ] ]
        ] ],
        [ "YARP 3.10.0 (XXXX-XX-XX)", "v3_10_0.html", [
          [ "YARP 3.10.0 Release Notes", "v3_10_0.html#autotoc_md424", [
            [ "Major Behaviour Changes", "v3_10_0.html#autotoc_md425", null ],
            [ "Deprecations and removals", "v3_10_0.html#autotoc_md426", null ],
            [ "Fixes", "v3_10_0.html#autotoc_md427", null ],
            [ "New Features", "v3_10_0.html#autotoc_md428", [
              [ "Carriers", "v3_10_0.html#autotoc_md430", null ],
              [ "Devices", "v3_10_0.html#autotoc_md431", [
                [ "Docker", "v3_10_0.html#autotoc_md429", null ],
                [ "controlboardremapper", "v3_10_0.html#autotoc_md432", null ],
                [ "deviceBundler", "v3_10_0.html#autotoc_md433", null ],
                [ "llmDevice", "v3_10_0.html#autotoc_md434", null ],
                [ "Navigation2D", "v3_10_0.html#autotoc_md435", null ],
                [ "Rangefinder2DTransformer", "v3_10_0.html#autotoc_md436", null ],
                [ "Rangefinder2D_nwc_yarp, Rangefinder2D_nws_yarp", "v3_10_0.html#autotoc_md437", null ],
                [ "ffmpeg_grabber", "v3_10_0.html#autotoc_md438", null ],
                [ "ffmpeg_writer", "v3_10_0.html#autotoc_md439", null ],
                [ "portaudio", "v3_10_0.html#autotoc_md440", null ],
                [ "FakePythonSpeechTranscription", "v3_10_0.html#autotoc_md441", null ],
                [ "multipleanalogsensorsclient", "v3_10_0.html#autotoc_md442", null ]
              ] ],
              [ "GUIs", "v3_10_0.html#autotoc_md443", [
                [ "yarpopencvdisplay", "v3_10_0.html#autotoc_md444", null ]
              ] ],
              [ "Libraries", "v3_10_0.html#autotoc_md445", [
                [ "<tt>lib_yarp_dev</tt>", "v3_10_0.html#autotoc_md446", null ],
                [ "<tt>lib_yarp_sig</tt>", "v3_10_0.html#autotoc_md447", null ]
              ] ],
              [ "Bindings", "v3_10_0.html#autotoc_md448", [
                [ "Python", "v3_10_0.html#autotoc_md449", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_10_0.html#autotoc_md450", null ]
          ] ]
        ] ],
        [ "YARP 3.9.1 (2024-11-12)", "v3_9_1.html", [
          [ "YARP 3.9.1 Release Notes", "v3_9_1.html#autotoc_md1157", [
            [ "Fixes", "v3_9_1.html#autotoc_md1158", [
              [ "<tt>bindings</tt>", "v3_9_1.html#autotoc_md1159", null ],
              [ "Devices", "v3_9_1.html#autotoc_md1160", null ],
              [ "Libraries", "v3_9_1.html#autotoc_md1161", [
                [ "<tt>libYARP_os</tt>", "v3_9_1.html#autotoc_md1162", null ],
                [ "<tt>yarpidl_thrift</tt>", "v3_9_1.html#autotoc_md1163", null ]
              ] ],
              [ "GUIs", "v3_9_1.html#autotoc_md1164", [
                [ "<tt>yarpviz</tt>", "v3_9_1.html#autotoc_md1165", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_9_1.html#autotoc_md1166", null ]
          ] ]
        ] ],
        [ "YARP 3.9.0 (2023-11-21)", "v3_9_0.html", [
          [ "YARP 3.9.0 Release Notes", "v3_9_0.html#autotoc_md1138", [
            [ "Major Behaviour Changes", "v3_9_0.html#autotoc_md1139", null ],
            [ "Deprecations and removals", "v3_9_0.html#autotoc_md1140", null ],
            [ "Fixes", "v3_9_0.html#autotoc_md1141", null ],
            [ "New Features", "v3_9_0.html#autotoc_md1142", [
              [ "Docker", "v3_9_0.html#autotoc_md1143", null ],
              [ "GUIs", "v3_9_0.html#autotoc_md1144", [
                [ "yarpaudiocontrolgui", "v3_9_0.html#autotoc_md1145", null ],
                [ "yarpllmgui", "v3_9_0.html#autotoc_md1146", null ]
              ] ],
              [ "Libraries", "v3_9_0.html#autotoc_md1147", [
                [ "libYARP_sig", "v3_9_0.html#autotoc_md1148", null ],
                [ "libYARP_companion", "v3_9_0.html#autotoc_md1149", null ],
                [ "libYARP_dev", "v3_9_0.html#autotoc_md1150", null ]
              ] ],
              [ "Devices", "v3_9_0.html#autotoc_md1151", [
                [ "frameTransformStorage + frameTransformClient + frameTransformServer", "v3_9_0.html#autotoc_md1152", null ],
                [ "chatBot", "v3_9_0.html#autotoc_md1153", null ],
                [ "speechSynthesizer", "v3_9_0.html#autotoc_md1154", null ],
                [ "speechTranscription", "v3_9_0.html#autotoc_md1155", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_9_0.html#autotoc_md1156", null ]
          ] ]
        ] ],
        [ "YARP 3.8.1 (2023-06-05)", "v3_8_1.html", [
          [ "YARP 3.8.1 Release Notes", "v3_8_1.html#autotoc_md1129", [
            [ "Bug Fixes", "v3_8_1.html#autotoc_md1130", [
              [ "tools", "v3_8_1.html#autotoc_md1131", [
                [ "<tt>yarpmotorgui</tt>", "v3_8_1.html#autotoc_md1132", null ]
              ] ],
              [ "devices", "v3_8_1.html#autotoc_md1133", [
                [ "multipleanalogsensorsserver", "v3_8_1.html#autotoc_md1134", null ],
                [ "serialPort_nws_yarp serialPort_nwc_yarp", "v3_8_1.html#autotoc_md1135", null ],
                [ "opencv_grabber", "v3_8_1.html#autotoc_md1136", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_8_1.html#autotoc_md1137", null ]
          ] ]
        ] ],
        [ "YARP 3.8.0 (2023-03-02)", "v3_8_0.html", [
          [ "YARP 3.8.0 Release Notes", "v3_8_0.html#autotoc_md1088", [
            [ "Deprecation and Behaviour Changes", "v3_8_0.html#autotoc_md1089", [
              [ "<tt>lib_yarp_os</tt>", "v3_8_0.html#autotoc_md1090", null ],
              [ "<tt>Devices</tt>", "v3_8_0.html#autotoc_md1091", null ]
            ] ],
            [ "New Features", "v3_8_0.html#autotoc_md1092", [
              [ "Libraries", "v3_8_0.html#autotoc_md1093", [
                [ "<tt>lib_yarp_companion</tt>", "v3_8_0.html#autotoc_md1094", null ],
                [ "<tt>lib_yarp_os</tt>", "v3_8_0.html#autotoc_md1095", null ],
                [ "<tt>lib_yarp_dev</tt>", "v3_8_0.html#autotoc_md1096", null ],
                [ "<tt>bindings</tt>", "v3_8_0.html#autotoc_md1097", null ],
                [ "<tt>libYARP_dev_tests</tt>", "v3_8_0.html#autotoc_md1098", null ],
                [ "<tt>libYARP_robotinterface</tt>", "v3_8_0.html#autotoc_md1099", null ]
              ] ],
              [ "Devices", "v3_8_0.html#autotoc_md1100", [
                [ "<tt>fakeLaserWithMotor</tt>", "v3_8_0.html#autotoc_md1101", null ],
                [ "<tt>rangefinder2D_nwc_yarp</tt>", "v3_8_0.html#autotoc_md1102", null ],
                [ "<tt>frameTransformServer</tt> + <tt>frameTransformClient</tt>", "v3_8_0.html#autotoc_md1103", null ]
              ] ],
              [ "<tt>yarpidl_thrift</tt>", "v3_8_0.html#autotoc_md1104", null ],
              [ "Extern", "v3_8_0.html#autotoc_md1105", [
                [ "<tt>Catch</tt>", "v3_8_0.html#autotoc_md1106", null ],
                [ "<tt>sqlite3</tt>", "v3_8_0.html#autotoc_md1107", null ]
              ] ],
              [ "GUIs", "v3_8_0.html#autotoc_md1108", [
                [ "<tt>yarpview</tt>", "v3_8_0.html#autotoc_md1109", null ],
                [ "<tt>yarpmotorgui</tt>", "v3_8_0.html#autotoc_md1110", null ]
              ] ],
              [ "YCM", "v3_8_0.html#autotoc_md1111", null ],
              [ "Other", "v3_8_0.html#autotoc_md1112", null ],
              [ "Portmonitors", "v3_8_0.html#autotoc_md1113", [
                [ "<tt>image_rotation</tt>", "v3_8_0.html#autotoc_md1114", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v3_8_0.html#autotoc_md1115", [
              [ "bindings", "v3_8_0.html#autotoc_md1116", null ],
              [ "devices", "v3_8_0.html#autotoc_md1117", [
                [ "<tt>ffmpeg_grabber</tt>", "v3_8_0.html#autotoc_md1118", null ],
                [ "<tt>AudioRecorderWrapper</tt>", "v3_8_0.html#autotoc_md1119", null ],
                [ "<tt>AudioPlayerWrapper</tt>", "v3_8_0.html#autotoc_md1120", null ],
                [ "<tt>frameTransformClient</tt>", "v3_8_0.html#autotoc_md1121", null ],
                [ "<tt>controlBoard_nws_yarp</tt>", "v3_8_0.html#autotoc_md1122", null ],
                [ "<tt>multipleanalogsensorsremapper</tt>", "v3_8_0.html#autotoc_md1123", null ]
              ] ],
              [ "Tools", "v3_8_0.html#autotoc_md1124", [
                [ "<tt>yarprobotinterface</tt>", "v3_8_0.html#autotoc_md1125", null ],
                [ "Yarp companion", "v3_8_0.html#autotoc_md1126", null ]
              ] ],
              [ "Integration Tests", "v3_8_0.html#autotoc_md1127", null ]
            ] ],
            [ "Contributors", "v3_8_0.html#autotoc_md1128", null ]
          ] ]
        ] ],
        [ "YARP 3.7.2 (2022-06-30)", "v3_7_2.html", [
          [ "YARP 3.7.2 Release Notes", "v3_7_2.html#autotoc_md1080", [
            [ "Bug Fixes", "v3_7_2.html#autotoc_md1081", [
              [ "Documentation", "v3_7_2.html#autotoc_md1082", null ],
              [ "Libraries", "v3_7_2.html#autotoc_md1083", [
                [ "<tt>lib_yarp_os</tt>", "v3_7_2.html#autotoc_md1084", null ]
              ] ],
              [ "Devices", "v3_7_2.html#autotoc_md1085", [
                [ "<tt>controlBoard_nws_yarp</tt>", "v3_7_2.html#autotoc_md1086", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_7_2.html#autotoc_md1087", null ]
          ] ]
        ] ],
        [ "YARP 3.7.1 (2022-06-21)", "v3_7_1.html", [
          [ "YARP 3.7.1 Release Notes", "v3_7_1.html#autotoc_md1071", [
            [ "Bug Fixes", "v3_7_1.html#autotoc_md1072", [
              [ "CMake", "v3_7_1.html#autotoc_md1073", null ],
              [ "Devices", "v3_7_1.html#autotoc_md1074", null ],
              [ "Libraries", "v3_7_1.html#autotoc_md1075", [
                [ "<tt>lib_yarp_dev</tt>", "v3_7_1.html#autotoc_md1076", null ]
              ] ],
              [ "Tools", "v3_7_1.html#autotoc_md1077", [
                [ "<tt>yarpmotorgui</tt>", "v3_7_1.html#autotoc_md1078", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_7_1.html#autotoc_md1079", null ]
          ] ]
        ] ],
        [ "YARP 3.7.0 (2022-05-25)", "v3_7_0.html", [
          [ "YARP 3.7.0 Release Notes", "v3_7_0.html#autotoc_md1046", [
            [ "Deprecation and Behaviour Changes", "v3_7_0.html#autotoc_md1047", [
              [ "<tt>lib_yarp_os</tt>", "v3_7_0.html#autotoc_md1048", null ],
              [ "<tt>Devices</tt>", "v3_7_0.html#autotoc_md1049", null ]
            ] ],
            [ "New Features", "v3_7_0.html#autotoc_md1050", [
              [ "Libraries", "v3_7_0.html#autotoc_md1051", [
                [ "<tt>lib_yarp_os</tt>", "v3_7_0.html#autotoc_md1052", null ],
                [ "<tt>lib_yarp_dev</tt>", "v3_7_0.html#autotoc_md1055", null ],
                [ "<tt>lib_yarp_companion</tt>", "v3_7_0.html#autotoc_md1056", null ],
                [ "<tt>libYARP_robotinterface</tt>", "v3_7_0.html#autotoc_md1057", null ]
              ] ],
              [ "Devices", "v3_7_0.html#autotoc_md1058", [
                [ "<tt>audioToFileDevice</tt>", "v3_7_0.html#autotoc_md1059", null ]
              ] ],
              [ "Port Monitors", "v3_7_0.html#autotoc_md1060", null ],
              [ "Tools", "v3_7_0.html#autotoc_md1061", [
                [ "<tt>yarpidl_thrift</tt>", "v3_7_0.html#autotoc_md1062", null ]
              ] ],
              [ "GUIs", "v3_7_0.html#autotoc_md1063", [
                [ "<tt>yarpmotorgui</tt>", "v3_7_0.html#autotoc_md1064", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v3_7_0.html#autotoc_md1065", [
              [ "Catch2", "v3_7_0.html#autotoc_md1066", null ],
              [ "CMake", "v3_7_0.html#autotoc_md1067", null ],
              [ "GUIs", "v3_7_0.html#autotoc_md1068", [
                [ "<tt>yarpmotorgui</tt>", "v3_7_0.html#autotoc_md1069", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_7_0.html#autotoc_md1070", null ]
          ] ]
        ] ],
        [ "YARP 3.6.0 (2021-12-24)", "v3_6_0.html", [
          [ "YARP 3.6.0 Release Notes", "v3_6_0.html#autotoc_md989", [
            [ "Important Changes", "v3_6_0.html#autotoc_md990", [
              [ "Dependencies", "v3_6_0.html#autotoc_md991", null ]
            ] ],
            [ "Deprecation and Behaviour Changes", "v3_6_0.html#autotoc_md992", [
              [ "Devices", "v3_6_0.html#autotoc_md993", null ]
            ] ],
            [ "New Features", "v3_6_0.html#autotoc_md994", [
              [ "Libraries", "v3_6_0.html#autotoc_md995", [
                [ "<tt>conf</tt>", "v3_6_0.html#autotoc_md996", null ],
                [ "<tt>os</tt>", "v3_6_0.html#autotoc_md997", null ],
                [ "<tt>sig</tt>", "v3_6_0.html#autotoc_md1003", null ],
                [ "<tt>dev</tt>", "v3_6_0.html#autotoc_md1004", null ]
              ] ],
              [ "Devices", "v3_6_0.html#autotoc_md1014", [
                [ "<tt>fakeLaser</tt>", "v3_6_0.html#autotoc_md1015", null ],
                [ "<tt>frameTransformServer</tt>", "v3_6_0.html#autotoc_md1016", null ],
                [ "<tt>frameTransformClient</tt>", "v3_6_0.html#autotoc_md1017", null ],
                [ "<tt>frameTransformStorage</tt>", "v3_6_0.html#autotoc_md1018", null ],
                [ "<tt>frameTransformContainer</tt>", "v3_6_0.html#autotoc_md1019", null ],
                [ "<tt>map2DStorage</tt>", "v3_6_0.html#autotoc_md1020", null ],
                [ "<tt>map2DServer</tt>", "v3_6_0.html#autotoc_md1021", null ],
                [ "<tt>remote_controlboard</tt>", "v3_6_0.html#autotoc_md1022", null ],
                [ "<tt>controlBoard_nws_yarp</tt>", "v3_6_0.html#autotoc_md1023", null ],
                [ "<tt>controlboardremapper</tt>", "v3_6_0.html#autotoc_md1024", null ],
                [ "<tt>fakeMotionControl</tt>", "v3_6_0.html#autotoc_md1025", null ],
                [ "<tt>portaudio</tt>", "v3_6_0.html#autotoc_md1026", null ],
                [ "<tt>portaudioPlayer</tt>", "v3_6_0.html#autotoc_md1027", null ],
                [ "<tt>portaudioRecorder</tt>", "v3_6_0.html#autotoc_md1028", null ]
              ] ],
              [ "Port Monitors", "v3_6_0.html#autotoc_md1029", null ],
              [ "Tools", "v3_6_0.html#autotoc_md1030", [
                [ "<tt>yarp</tt>", "v3_6_0.html#autotoc_md1031", null ],
                [ "<tt>yarprun</tt>", "v3_6_0.html#autotoc_md1032", null ]
              ] ],
              [ "<tt>robotinterface</tt>", "v3_6_0.html#autotoc_md1033", [
                [ "<tt>yarpidl_thrift</tt>", "v3_6_0.html#autotoc_md1034", null ]
              ] ],
              [ "GUIs", "v3_6_0.html#autotoc_md1035", [
                [ "<tt>yarpmotorgui</tt>", "v3_6_0.html#autotoc_md1036", null ],
                [ "<tt>yarplogger</tt>", "v3_6_0.html#autotoc_md1037", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v3_6_0.html#autotoc_md1038", [
              [ "Build System", "v3_6_0.html#autotoc_md1039", null ],
              [ "Libraries", "v3_6_0.html#autotoc_md1040", [
                [ "<tt>sig</tt>", "v3_6_0.html#autotoc_md1041", null ]
              ] ],
              [ "GUIs", "v3_6_0.html#autotoc_md1042", [
                [ "<tt>yarplogger</tt>", "v3_6_0.html#autotoc_md1043", null ]
              ] ],
              [ "Bindings", "v3_6_0.html#autotoc_md1044", null ]
            ] ],
            [ "Contributors", "v3_6_0.html#autotoc_md1045", null ]
          ] ]
        ] ],
        [ "YARP 3.5.1 (2021-11-10)", "v3_5_1.html", [
          [ "YARP 3.5.1 Release Notes", "v3_5_1.html#autotoc_md943", [
            [ "New Features", "v3_5_1.html#autotoc_md944", [
              [ "Libraries", "v3_5_1.html#autotoc_md945", [
                [ "<tt>math</tt>", "v3_5_1.html#autotoc_md946", null ]
              ] ],
              [ "Build System", "v3_5_1.html#autotoc_md947", null ],
              [ "Libraries", "v3_5_1.html#autotoc_md948", [
                [ "<tt>os</tt>", "v3_5_1.html#autotoc_md949", null ]
              ] ],
              [ "<tt>dev</tt>", "v3_5_1.html#autotoc_md953", null ],
              [ "<tt>robotinterface</tt>", "v3_5_1.html#autotoc_md954", null ],
              [ "<tt>run</tt>", "v3_5_1.html#autotoc_md955", null ],
              [ "Devices", "v3_5_1.html#autotoc_md956", [
                [ "<tt>audioFromFileDevice</tt>", "v3_5_1.html#autotoc_md957", null ],
                [ "<tt>controlBoard_nws_yarp</tt>", "v3_5_1.html#autotoc_md958", null ]
              ] ],
              [ "<tt>controlBoard_nws_ros</tt>", "v3_5_1.html#autotoc_md959", [
                [ "<tt>controlboardremapper</tt>", "v3_5_1.html#autotoc_md960", null ],
                [ "<tt>ffmpeg_grabber</tt>", "v3_5_1.html#autotoc_md961", null ],
                [ "<tt>ffmpeg_writer</tt>", "v3_5_1.html#autotoc_md962", null ]
              ] ],
              [ "<tt>frameGrabber_nws_ros</tt>", "v3_5_1.html#autotoc_md963", [
                [ "<tt>frameTransformClient</tt>", "v3_5_1.html#autotoc_md964", null ],
                [ "<tt>frameTransformServer</tt>", "v3_5_1.html#autotoc_md965", null ],
                [ "<tt>frameTransformGet_nwc_yarp</tt>", "v3_5_1.html#autotoc_md966", null ],
                [ "<tt>frameTransformSetMultiplexer</tt>", "v3_5_1.html#autotoc_md967", null ],
                [ "<tt>frameTransformStorage</tt>", "v3_5_1.html#autotoc_md968", null ],
                [ "<tt>frameTransformContainer</tt>", "v3_5_1.html#autotoc_md969", null ],
                [ "<tt>frameTransformSet_nwc_yarp</tt>", "v3_5_1.html#autotoc_md970", null ],
                [ "<tt>frameTransformSet_nws_yarp</tt>", "v3_5_1.html#autotoc_md971", null ],
                [ "<tt>frameTransformGet_nwc_yarp</tt>", "v3_5_1.html#autotoc_md972", null ],
                [ "<tt>frameTransformGet_nws_yarp</tt>", "v3_5_1.html#autotoc_md973", null ],
                [ "<tt>frameTransformSet_nwc_ros</tt>", "v3_5_1.html#autotoc_md974", null ],
                [ "<tt>frameTransformSet_nws_ros</tt>", "v3_5_1.html#autotoc_md975", null ],
                [ "<tt>frameTransformGet_nwc_ros</tt>", "v3_5_1.html#autotoc_md976", null ],
                [ "<tt>map2D_nws_yarp</tt>", "v3_5_1.html#autotoc_md977", null ],
                [ "<tt>opencv_grabber</tt>", "v3_5_1.html#autotoc_md978", null ],
                [ "<tt>rgbdSensor_nws_ros</tt>", "v3_5_1.html#autotoc_md979", null ],
                [ "<tt>transformClient</tt>", "v3_5_1.html#autotoc_md980", null ]
              ] ],
              [ "Port Monitors", "v3_5_1.html#autotoc_md981", [
                [ "<tt>image_compression_ffmpeg</tt>", "v3_5_1.html#autotoc_md982", null ]
              ] ],
              [ "GUIs", "v3_5_1.html#autotoc_md983", [
                [ "<tt>yarplogger</tt>", "v3_5_1.html#autotoc_md984", null ],
                [ "<tt>yarpmanager</tt>", "v3_5_1.html#autotoc_md985", null ]
              ] ],
              [ "Bindings", "v3_5_1.html#autotoc_md986", [
                [ "Python", "v3_5_1.html#autotoc_md987", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_5_1.html#autotoc_md988", null ]
          ] ]
        ] ],
        [ "YARP 3.5.0 (2021-07-15)", "v3_5_0.html", [
          [ "YARP 3.5.0 Release Notes", "v3_5_0.html#autotoc_md841", [
            [ "Important Changes", "v3_5_0.html#autotoc_md842", [
              [ "Dependencies", "v3_5_0.html#autotoc_md843", null ],
              [ "Libraries", "v3_5_0.html#autotoc_md844", [
                [ "<tt>sig</tt>", "v3_5_0.html#autotoc_md845", null ]
              ] ],
              [ "Devices", "v3_5_0.html#autotoc_md847", null ]
            ] ],
            [ "Deprecation and Behaviour Changes", "v3_5_0.html#autotoc_md848", [
              [ "Libraries", "v3_5_0.html#autotoc_md849", [
                [ "<tt>conf</tt>", "v3_5_0.html#autotoc_md850", null ],
                [ "<tt>os</tt>", "v3_5_0.html#autotoc_md851", null ],
                [ "<tt>sig</tt>", "v3_5_0.html#autotoc_md863", null ],
                [ "<tt>dev</tt>", "v3_5_0.html#autotoc_md865", null ],
                [ "<tt>robotinterface</tt>", "v3_5_0.html#autotoc_md868", null ]
              ] ],
              [ "Port Monitors", "v3_5_0.html#autotoc_md869", null ],
              [ "Devices", "v3_5_0.html#autotoc_md870", null ]
            ] ],
            [ "New Features", "v3_5_0.html#autotoc_md871", [
              [ "Libraries", "v3_5_0.html#autotoc_md872", [
                [ "<tt>conf</tt>", "v3_5_0.html#autotoc_md873", null ],
                [ "<tt>os</tt>", "v3_5_0.html#autotoc_md874", null ],
                [ "<tt>Bottle</tt>", "v3_5_0.html#autotoc_md875", null ],
                [ "<tt>sig</tt>", "v3_5_0.html#autotoc_md885", null ],
                [ "<tt>dev</tt>", "v3_5_0.html#autotoc_md891", null ],
                [ "<tt>robotinterface</tt>", "v3_5_0.html#autotoc_md900", null ]
              ] ],
              [ "Carriers", "v3_5_0.html#autotoc_md902", null ],
              [ "Port Monitors", "v3_5_0.html#autotoc_md903", null ],
              [ "Devices", "v3_5_0.html#autotoc_md904", [
                [ "<tt>AudioPlayerWrapper</tt>", "v3_5_0.html#autotoc_md905", null ],
                [ "<tt>AudioRecorderWrapper</tt>", "v3_5_0.html#autotoc_md906", null ],
                [ "<tt>fakeFrameGrabber</tt>", "v3_5_0.html#autotoc_md907", null ],
                [ "<tt>fakeLaser</tt>", "v3_5_0.html#autotoc_md908", null ],
                [ "<tt>fakeMicrophone</tt>", "v3_5_0.html#autotoc_md909", null ],
                [ "<tt>fakeNavigation</tt>", "v3_5_0.html#autotoc_md910", null ],
                [ "<tt>frameTransformServer</tt>", "v3_5_0.html#autotoc_md911", null ],
                [ "<tt>map2DServer</tt>", "v3_5_0.html#autotoc_md912", null ],
                [ "<tt>navigation2DClient</tt>", "v3_5_0.html#autotoc_md913", null ]
              ] ],
              [ "Tools", "v3_5_0.html#autotoc_md914", [
                [ "<tt>yarp</tt>", "v3_5_0.html#autotoc_md915", null ],
                [ "<tt>yarpdatadumper</tt>", "v3_5_0.html#autotoc_md916", null ],
                [ "<tt>yarprobotinterface</tt>", "v3_5_0.html#autotoc_md917", null ],
                [ "<tt>yarpidl_thrift</tt>", "v3_5_0.html#autotoc_md918", null ]
              ] ],
              [ "GUIs", "v3_5_0.html#autotoc_md919", [
                [ "<tt>yarpview</tt>", "v3_5_0.html#autotoc_md920", null ],
                [ "yarpdataplayer", "v3_5_0.html#autotoc_md921", null ]
              ] ],
              [ "Bindings", "v3_5_0.html#autotoc_md922", null ]
            ] ],
            [ "New Experimental Features", "v3_5_0.html#autotoc_md923", [
              [ "Carriers", "v3_5_0.html#autotoc_md924", null ],
              [ "Devices", "v3_5_0.html#autotoc_md925", null ],
              [ "Bindings", "v3_5_0.html#autotoc_md926", [
                [ "Python", "v3_5_0.html#autotoc_md927", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v3_5_0.html#autotoc_md928", [
              [ "Libraries", "v3_5_0.html#autotoc_md929", [
                [ "<tt>sig</tt>", "v3_5_0.html#autotoc_md930", null ]
              ] ]
            ] ],
            [ "Carriers", "v3_5_0.html#autotoc_md933", [
              [ "<tt>portmonitor</tt>", "v3_5_0.html#autotoc_md934", null ],
              [ "Devices", "v3_5_0.html#autotoc_md935", [
                [ "<tt>grabberDual</tt>", "v3_5_0.html#autotoc_md936", null ]
              ] ],
              [ "Devices", "v3_5_0.html#autotoc_md937", [
                [ "<tt>RGBDSensorClient</tt>", "v3_5_0.html#autotoc_md938", null ],
                [ "<tt>map2DServer</tt>", "v3_5_0.html#autotoc_md939", null ]
              ] ],
              [ "GUIs", "v3_5_0.html#autotoc_md940", [
                [ "yarpdataplayer", "v3_5_0.html#autotoc_md941", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_5_0.html#autotoc_md942", null ]
          ] ]
        ] ],
        [ "YARP 3.4.6 (2021-07-02)", "v3_4_6.html", [
          [ "YARP 3.4.6 Release Notes", "v3_4_6.html#autotoc_md826", [
            [ "Bug Fixes", "v3_4_6.html#autotoc_md827", null ],
            [ "Build System", "v3_4_6.html#autotoc_md828", null ],
            [ "Libraries", "v3_4_6.html#autotoc_md829", [
              [ "<tt>sig</tt>", "v3_4_6.html#autotoc_md830", [
                [ "<tt>Image</tt>", "v3_4_6.html#autotoc_md831", null ]
              ] ],
              [ "<tt>dev</tt>", "v3_4_6.html#autotoc_md832", [
                [ "<tt>DeviceResponder</tt>", "v3_4_6.html#autotoc_md833", null ]
              ] ]
            ] ],
            [ "GUIs", "v3_4_6.html#autotoc_md834", [
              [ "<tt>yarpview</tt>", "v3_4_6.html#autotoc_md835", null ]
            ] ],
            [ "Devices", "v3_4_6.html#autotoc_md836", [
              [ "<tt>localization2DClient</tt>", "v3_4_6.html#autotoc_md837", null ],
              [ "<tt>navigation2DClient</tt>", "v3_4_6.html#autotoc_md838", null ],
              [ "<tt>localization2DServer</tt>", "v3_4_6.html#autotoc_md839", null ]
            ] ],
            [ "Contributors", "v3_4_6.html#autotoc_md840", null ]
          ] ]
        ] ],
        [ "YARP 3.4.5 (2021-05-24)", "v3_4_5.html", [
          [ "YARP 3.4.5 Release Notes", "v3_4_5.html#autotoc_md818", [
            [ "Bug Fixes", "v3_4_5.html#autotoc_md819", [
              [ "Libraries", "v3_4_5.html#autotoc_md820", [
                [ "<tt>sig</tt>", "v3_4_5.html#autotoc_md821", null ]
              ] ],
              [ "Devices", "v3_4_5.html#autotoc_md823", [
                [ "<tt>BatteryWrapper</tt>", "v3_4_5.html#autotoc_md824", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_4_5.html#autotoc_md825", null ]
          ] ]
        ] ],
        [ "YARP 3.4.4 (2021-05-19)", "v3_4_4.html", [
          [ "YARP 3.4.4 Release Notes", "v3_4_4.html#autotoc_md807", [
            [ "Bug Fixes", "v3_4_4.html#autotoc_md808", [
              [ "Build System", "v3_4_4.html#autotoc_md809", null ],
              [ "Libraries", "v3_4_4.html#autotoc_md810", null ],
              [ "<tt>conf</tt>", "v3_4_4.html#autotoc_md811", [
                [ "<tt>os</tt>", "v3_4_4.html#autotoc_md812", null ]
              ] ],
              [ "Tools", "v3_4_4.html#autotoc_md813", [
                [ "<tt>yarplogger</tt>", "v3_4_4.html#autotoc_md814", null ]
              ] ],
              [ "Bindings", "v3_4_4.html#autotoc_md815", [
                [ "Python", "v3_4_4.html#autotoc_md816", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_4_4.html#autotoc_md817", null ]
          ] ]
        ] ],
        [ "YARP 3.4.3 (2021-02-23)", "v3_4_3.html", [
          [ "YARP 3.4.3 Release Notes", "v3_4_3.html#autotoc_md796", [
            [ "Bug Fixes", "v3_4_3.html#autotoc_md797", [
              [ "Libraries", "v3_4_3.html#autotoc_md798", [
                [ "<tt>robotinterface</tt>", "v3_4_3.html#autotoc_md799", null ]
              ] ],
              [ "Devices", "v3_4_3.html#autotoc_md800", [
                [ "<tt>controlboardwrapper2</tt>", "v3_4_3.html#autotoc_md801", null ],
                [ "<tt>fakeFrameGrabber</tt>", "v3_4_3.html#autotoc_md802", null ],
                [ "<tt>virtualAnalogWrapper</tt>", "v3_4_3.html#autotoc_md803", null ]
              ] ],
              [ "GUI", "v3_4_3.html#autotoc_md804", [
                [ "yarpmotorgui", "v3_4_3.html#autotoc_md805", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_4_3.html#autotoc_md806", null ]
          ] ]
        ] ],
        [ "YARP 3.4.2 (2021-01-19)", "v3_4_2.html", [
          [ "YARP 3.4.2 Release Notes", "v3_4_2.html#autotoc_md775", [
            [ "Bug Fixes", "v3_4_2.html#autotoc_md776", [
              [ "Build System", "v3_4_2.html#autotoc_md777", null ],
              [ "Libraries", "v3_4_2.html#autotoc_md778", [
                [ "<tt>os</tt>", "v3_4_2.html#autotoc_md779", null ],
                [ "<tt>NameSpace</tt>", "v3_4_2.html#autotoc_md781", null ],
                [ "<tt>sig</tt>", "v3_4_2.html#autotoc_md782", null ]
              ] ],
              [ "Devices", "v3_4_2.html#autotoc_md785", [
                [ "<tt>controlboardwrapper2</tt>", "v3_4_2.html#autotoc_md786", null ],
                [ "<tt>ffmpeg</tt>", "v3_4_2.html#autotoc_md787", null ],
                [ "<tt>realsense2</tt>", "v3_4_2.html#autotoc_md788", null ]
              ] ],
              [ "Tools", "v3_4_2.html#autotoc_md789", [
                [ "<tt>yarpmotorgui</tt>", "v3_4_2.html#autotoc_md790", null ],
                [ "<tt>yarpmobilebasegui</tt>", "v3_4_2.html#autotoc_md791", null ]
              ] ],
              [ "GUIs", "v3_4_2.html#autotoc_md792", [
                [ "<tt>yarpviz</tt>", "v3_4_2.html#autotoc_md793", null ],
                [ "<tt>yarpbatterygui</tt>", "v3_4_2.html#autotoc_md794", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_4_2.html#autotoc_md795", null ]
          ] ]
        ] ],
        [ "YARP 3.4.1 (2020-09-28)", "v3_4_1.html", [
          [ "YARP 3.4.1 Release Notes", "v3_4_1.html#autotoc_md757", [
            [ "Bug Fixes", "v3_4_1.html#autotoc_md758", [
              [ "Build System", "v3_4_1.html#autotoc_md759", null ],
              [ "Libraries", "v3_4_1.html#autotoc_md760", [
                [ "<tt>os</tt>", "v3_4_1.html#autotoc_md761", null ],
                [ "<tt>sig</tt>", "v3_4_1.html#autotoc_md763", null ]
              ] ],
              [ "Devices", "v3_4_1.html#autotoc_md765", [
                [ "<tt>FakeFrameGrabber</tt>", "v3_4_1.html#autotoc_md766", null ],
                [ "<tt>multipleanalogsensorsserver</tt>", "v3_4_1.html#autotoc_md767", null ],
                [ "<tt>realsense2Tracking</tt>", "v3_4_1.html#autotoc_md768", null ],
                [ "<tt>ovrheadset</tt>", "v3_4_1.html#autotoc_md769", null ]
              ] ],
              [ "Tools", "v3_4_1.html#autotoc_md770", [
                [ "<tt>yarpdatadumper</tt>", "v3_4_1.html#autotoc_md771", null ],
                [ "<tt>yarpmanager</tt>", "v3_4_1.html#autotoc_md772", null ],
                [ "<tt>yarprobotinterface</tt>", "v3_4_1.html#autotoc_md773", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_4_1.html#autotoc_md774", null ]
          ] ]
        ] ],
        [ "YARP 3.4.0 (2020-07-31)", "v3_4_0.html", [
          [ "YARP 3.4.0 Release Notes", "v3_4_0.html#autotoc_md682", [
            [ "Important Changes", "v3_4_0.html#autotoc_md683", null ],
            [ "Deprecation and Behaviour Changes", "v3_4_0.html#autotoc_md684", [
              [ "Build System", "v3_4_0.html#autotoc_md685", [
                [ "os", "v3_4_0.html#autotoc_md687", null ],
                [ "dev", "v3_4_0.html#autotoc_md694", null ]
              ] ],
              [ "Devices", "v3_4_0.html#autotoc_md695", null ],
              [ "Tools", "v3_4_0.html#autotoc_md696", null ]
            ] ],
            [ "New Features", "v3_4_0.html#autotoc_md698", [
              [ "Build System", "v3_4_0.html#autotoc_md699", null ],
              [ "Libraries", "v3_4_0.html#autotoc_md702", [
                [ "conf", "v3_4_0.html#autotoc_md703", null ],
                [ "os", "v3_4_0.html#autotoc_md704", null ],
                [ "sig", "v3_4_0.html#autotoc_md712", null ],
                [ "math", "v3_4_0.html#autotoc_md715", null ],
                [ "dev", "v3_4_0.html#autotoc_md716", null ],
                [ "logger", "v3_4_0.html#autotoc_md717", null ]
              ] ],
              [ "Carriers", "v3_4_0.html#autotoc_md718", null ],
              [ "Devices", "v3_4_0.html#autotoc_md719", null ],
              [ "Tools", "v3_4_0.html#autotoc_md734", null ],
              [ "GUIs", "v3_4_0.html#autotoc_md737", null ],
              [ "Bindings", "v3_4_0.html#autotoc_md743", null ]
            ] ],
            [ "New Experimental Features", "v3_4_0.html#autotoc_md744", [
              [ "Libraries", "v3_4_0.html#autotoc_md745", [
                [ "os", "v3_4_0.html#autotoc_md746", null ],
                [ "robotinterface", "v3_4_0.html#autotoc_md747", null ]
              ] ],
              [ "Carriers", "v3_4_0.html#autotoc_md748", null ],
              [ "Devices", "v3_4_0.html#autotoc_md749", null ]
            ] ],
            [ "Bug Fixes", "v3_4_0.html#autotoc_md750", [
              [ "Libraries", "v3_4_0.html#autotoc_md751", [
                [ "os", "v3_4_0.html#autotoc_md752", null ],
                [ "sig", "v3_4_0.html#autotoc_md754", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_4_0.html#autotoc_md756", null ]
          ] ]
        ] ],
        [ "YARP 3.3.3 (2020-07-20)", "v3_3_3.html", [
          [ "YARP 3.3.3 Release Notes", "v3_3_3.html#autotoc_md663", [
            [ "Bug Fixes", "v3_3_3.html#autotoc_md664", [
              [ "Build System", "v3_3_3.html#autotoc_md665", null ],
              [ "Libraries", "v3_3_3.html#autotoc_md666", [
                [ "os", "v3_3_3.html#autotoc_md667", null ],
                [ "dev", "v3_3_3.html#autotoc_md671", null ]
              ] ],
              [ "Devices", "v3_3_3.html#autotoc_md672", null ],
              [ "GUIs", "v3_3_3.html#autotoc_md679", null ]
            ] ],
            [ "Contributors", "v3_3_3.html#autotoc_md681", null ]
          ] ]
        ] ],
        [ "YARP 3.3.2 (2020-02-19)", "v3_3_2.html", [
          [ "YARP 3.3.2 Release Notes", "v3_3_2.html#autotoc_md656", [
            [ "Contributors", "v3_3_2.html#autotoc_md662", null ]
          ] ]
        ] ],
        [ "YARP 3.3.1 (2020-01-17)", "v3_3_1.html", [
          [ "YARP 3.3.1 Release Notes", "v3_3_1.html#autotoc_md643", [
            [ "Important Changes", "v3_3_1.html#autotoc_md644", [
              [ "Dependencies", "v3_3_1.html#autotoc_md645", null ]
            ] ],
            [ "Bug Fixes", "v3_3_1.html#autotoc_md646", [
              [ "Libraries", "v3_3_1.html#autotoc_md647", [
                [ "YARP_dev", "v3_3_1.html#autotoc_md648", null ]
              ] ],
              [ "Devices", "v3_3_1.html#autotoc_md649", [
                [ "grabberDual", "v3_3_1.html#autotoc_md650", null ]
              ] ],
              [ "Tools", "v3_3_1.html#autotoc_md651", [
                [ "yarpdataplayer", "v3_3_1.html#autotoc_md652", null ]
              ] ],
              [ "Bindings", "v3_3_1.html#autotoc_md653", [
                [ "Perl", "v3_3_1.html#autotoc_md654", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_3_1.html#autotoc_md655", null ]
          ] ]
        ] ],
        [ "YARP 3.3.0 (2019-12-05)", "v3_3_0.html", [
          [ "YARP 3.3.0 Release Notes", "v3_3_0.html#autotoc_md618", [
            [ "Important Changes", "v3_3_0.html#autotoc_md619", [
              [ "Dependencies", "v3_3_0.html#autotoc_md620", null ],
              [ "Build System", "v3_3_0.html#autotoc_md621", null ],
              [ "Libraries", "v3_3_0.html#autotoc_md622", [
                [ "YARP_os", "v3_3_0.html#autotoc_md623", null ],
                [ "YARP_dev", "v3_3_0.html#autotoc_md624", null ]
              ] ]
            ] ],
            [ "New Features", "v3_3_0.html#autotoc_md625", [
              [ "Build System", "v3_3_0.html#autotoc_md626", null ],
              [ "Libraries", "v3_3_0.html#autotoc_md627", [
                [ "YARP_conf", "v3_3_0.html#autotoc_md628", null ],
                [ "YARP_os", "v3_3_0.html#autotoc_md629", null ],
                [ "YARP_dev", "v3_3_0.html#autotoc_md630", null ],
                [ "YARP_run", "v3_3_0.html#autotoc_md631", null ]
              ] ],
              [ "Tools", "v3_3_0.html#autotoc_md632", null ],
              [ "GUIs", "v3_3_0.html#autotoc_md635", null ],
              [ "devices", "v3_3_0.html#autotoc_md637", [
                [ "multipleanalogsensorsclient", "v3_3_0.html#autotoc_md638", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_3_0.html#autotoc_md642", null ]
          ] ]
        ] ],
        [ "YARP 3.2.2 (2019-11-29)", "v3_2_2.html", [
          [ "YARP 3.2.2 Release Notes", "v3_2_2.html#autotoc_md609", [
            [ "Bug Fixes", "v3_2_2.html#autotoc_md610", [
              [ "Build System", "v3_2_2.html#autotoc_md611", null ],
              [ "Devices", "v3_2_2.html#autotoc_md612", null ],
              [ "Tools", "v3_2_2.html#autotoc_md615", null ]
            ] ],
            [ "Contributors", "v3_2_2.html#autotoc_md617", null ]
          ] ]
        ] ],
        [ "YARP 3.2.1 (2019-09-25)", "v3_2_1.html", [
          [ "YARP 3.2.1 Release Notes", "v3_2_1.html#autotoc_md596", [
            [ "Bug Fixes", "v3_2_1.html#autotoc_md597", [
              [ "Carriers", "v3_2_1.html#autotoc_md598", null ],
              [ "Devices", "v3_2_1.html#autotoc_md600", null ],
              [ "Tools", "v3_2_1.html#autotoc_md602", null ],
              [ "GUIs", "v3_2_1.html#autotoc_md605", null ]
            ] ],
            [ "Contributors", "v3_2_1.html#autotoc_md608", null ]
          ] ]
        ] ],
        [ "YARP 3.2.0 (2019-06-27)", "v3_2_0.html", [
          [ "YARP 3.2.0 Release Notes", "v3_2_0.html#autotoc_md586", [
            [ "Important Changes", "v3_2_0.html#autotoc_md587", [
              [ "Dependencies", "v3_2_0.html#autotoc_md588", null ],
              [ "Bindings", "v3_2_0.html#autotoc_md589", null ],
              [ "Devices", "v3_2_0.html#autotoc_md590", null ]
            ] ],
            [ "New Features", "v3_2_0.html#autotoc_md591", [
              [ "Build System", "v3_2_0.html#autotoc_md592", null ],
              [ "Libraries", "v3_2_0.html#autotoc_md593", [
                [ "YARP_conf", "v3_2_0.html#autotoc_md594", null ],
                [ "YARP_OS", "v3_2_0.html#autotoc_md595", null ]
              ] ]
            ] ]
          ] ]
        ] ],
        [ "YARP 3.1.2 (2019-06-03)", "v3_1_2.html", [
          [ "YARP 3.1.2 Release Notes", "v3_1_2.html#autotoc_md578", [
            [ "Bug Fixes", "v3_1_2.html#autotoc_md579", [
              [ "CMake", "v3_1_2.html#autotoc_md580", null ],
              [ "Libraries", "v3_1_2.html#autotoc_md581", [
                [ "<tt>YARP_dev</tt>", "v3_1_2.html#autotoc_md582", null ]
              ] ],
              [ "Devices", "v3_1_2.html#autotoc_md583", [
                [ "<tt>realsense2</tt>", "v3_1_2.html#autotoc_md584", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_1_2.html#autotoc_md585", null ]
          ] ]
        ] ],
        [ "YARP 3.1.1 (2019-04-18)", "v3_1_1.html", [
          [ "YARP 3.1.1 Release Notes", "v3_1_1.html#autotoc_md556", [
            [ "New Features", "v3_1_1.html#autotoc_md557", [
              [ "Build System", "v3_1_1.html#autotoc_md558", null ]
            ] ],
            [ "Bug Fixes", "v3_1_1.html#autotoc_md559", [
              [ "CMake Modules", "v3_1_1.html#autotoc_md560", [
                [ "<tt>YarpInstallationHelpers</tt>", "v3_1_1.html#autotoc_md561", null ]
              ] ],
              [ "Libraries", "v3_1_1.html#autotoc_md562", [
                [ "<tt>YARP_OS</tt>", "v3_1_1.html#autotoc_md563", null ],
                [ "<tt>YARP_dev</tt>", "v3_1_1.html#autotoc_md564", null ],
                [ "<tt>YARP_companion</tt>", "v3_1_1.html#autotoc_md565", null ],
                [ "<tt>YARP_sig</tt>", "v3_1_1.html#autotoc_md566", null ]
              ] ],
              [ "Tools", "v3_1_1.html#autotoc_md567", [
                [ "yarpidl_thrift", "v3_1_1.html#autotoc_md568", null ]
              ] ],
              [ "Bindings", "v3_1_1.html#autotoc_md569", null ],
              [ "GUIs", "v3_1_1.html#autotoc_md570", [
                [ "<tt>yarpdataplayer</tt>", "v3_1_1.html#autotoc_md571", null ]
              ] ],
              [ "Devices", "v3_1_1.html#autotoc_md572", [
                [ "<tt>RemoteControlBoard</tt>", "v3_1_1.html#autotoc_md573", null ],
                [ "<tt>realsense2</tt>", "v3_1_1.html#autotoc_md574", null ],
                [ "<tt>ffmpeg</tt>", "v3_1_1.html#autotoc_md575", null ],
                [ "<tt>imuBosch_BNO055</tt>", "v3_1_1.html#autotoc_md576", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_1_1.html#autotoc_md577", null ]
          ] ]
        ] ],
        [ "YARP 3.1.0 (2018-07-31)", "v3_1_0.html", [
          [ "YARP 3.1.0 Release Notes", "v3_1_0.html#autotoc_md541", [
            [ "New Features", "v3_1_0.html#autotoc_md542", [
              [ "Libraries", "v3_1_0.html#autotoc_md543", [
                [ "YARP_OS", "v3_1_0.html#autotoc_md544", null ],
                [ "YARP_DEV", "v3_1_0.html#autotoc_md545", null ],
                [ "YARP_sig", "v3_1_0.html#autotoc_md546", null ]
              ] ],
              [ "Devices", "v3_1_0.html#autotoc_md547", [
                [ "imuBosch_BNO055", "v3_1_0.html#autotoc_md548", null ],
                [ "yarp_test_grabber", "v3_1_0.html#autotoc_md549", null ]
              ] ],
              [ "Tools", "v3_1_0.html#autotoc_md550", [
                [ "yarp", "v3_1_0.html#autotoc_md551", null ]
              ] ],
              [ "Bindings", "v3_1_0.html#autotoc_md552", [
                [ "IInteractionMode interface bindings", "v3_1_0.html#autotoc_md553", null ],
                [ "Multiple Analog Sensors interfaces bindings", "v3_1_0.html#autotoc_md554", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_1_0.html#autotoc_md555", null ]
          ] ]
        ] ],
        [ "YARP 3.0.1 (2018-07-25)", "v3_0_1.html", [
          [ "YARP 3.0.1 Release Notes", "v3_0_1.html#autotoc_md396", [
            [ "Important Changes", "v3_0_1.html#autotoc_md397", null ],
            [ "New Features", "v3_0_1.html#autotoc_md399", [
              [ "Libraries", "v3_0_1.html#autotoc_md400", [
                [ "YARP_rosmsg", "v3_0_1.html#autotoc_md401", null ]
              ] ],
              [ "Tools", "v3_0_1.html#autotoc_md402", [
                [ "<tt>yarprobotinterface</tt>", "v3_0_1.html#autotoc_md403", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v3_0_1.html#autotoc_md404", [
              [ "Build System", "v3_0_1.html#autotoc_md405", null ],
              [ "Libraries", "v3_0_1.html#autotoc_md406", [
                [ "YARP_OS", "v3_0_1.html#autotoc_md407", null ],
                [ "YARP_dev", "v3_0_1.html#autotoc_md408", null ],
                [ "YARP_math", "v3_0_1.html#autotoc_md409", null ],
                [ "YARP_pcl", "v3_0_1.html#autotoc_md410", null ],
                [ "YARP_sig", "v3_0_1.html#autotoc_md411", null ],
                [ "YARP_rosmsg", "v3_0_1.html#autotoc_md412", null ]
              ] ],
              [ "Tools", "v3_0_1.html#autotoc_md413", [
                [ "yarpidl_rosmsg", "v3_0_1.html#autotoc_md414", null ]
              ] ],
              [ "GUIs", "v3_0_1.html#autotoc_md415", [
                [ "yarpscope", "v3_0_1.html#autotoc_md416", null ]
              ] ],
              [ "Devices", "v3_0_1.html#autotoc_md417", [
                [ "rplidar2", "v3_0_1.html#autotoc_md418", null ],
                [ "realsense2", "v3_0_1.html#autotoc_md419", null ],
                [ "multipleanalogsensorsremapper", "v3_0_1.html#autotoc_md420", null ],
                [ "batteryClient", "v3_0_1.html#autotoc_md421", null ],
                [ "batteryWrapper", "v3_0_1.html#autotoc_md422", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_0_1.html#autotoc_md423", null ]
          ] ]
        ] ],
        [ "YARP 3.0.0 (2018-06-11)", "v3_0_0.html", [
          [ "YARP 3.0.0 Release Notes", "v3_0_0.html#autotoc_md360", [
            [ "Important Changes", "v3_0_0.html#autotoc_md361", [
              [ "Build System", "v3_0_0.html#autotoc_md362", null ],
              [ "Libraries", "v3_0_0.html#autotoc_md363", [
                [ "<tt>YARP_conf</tt>", "v3_0_0.html#autotoc_md364", null ],
                [ "<tt>YARP_OS</tt>", "v3_0_0.html#autotoc_md365", null ],
                [ "<tt>YARP_dev</tt>", "v3_0_0.html#autotoc_md366", null ],
                [ "<tt>YARP_sig</tt>", "v3_0_0.html#autotoc_md367", null ],
                [ "<tt>YARP_manager</tt>", "v3_0_0.html#autotoc_md368", null ],
                [ "<tt>libyarpcxx</tt>", "v3_0_0.html#autotoc_md369", null ],
                [ "<tt>YARP_math</tt>", "v3_0_0.html#autotoc_md370", null ],
                [ "<tt>YARP_companion</tt>", "v3_0_0.html#autotoc_md371", null ]
              ] ],
              [ "Tools", "v3_0_0.html#autotoc_md372", [
                [ "<tt>yarpidl_thrift</tt>", "v3_0_0.html#autotoc_md373", null ]
              ] ],
              [ "Devices", "v3_0_0.html#autotoc_md374", null ]
            ] ],
            [ "New Features", "v3_0_0.html#autotoc_md375", [
              [ "Build System", "v3_0_0.html#autotoc_md376", null ],
              [ "CMake Modules", "v3_0_0.html#autotoc_md377", [
                [ "<tt>YarpPlugin</tt>", "v3_0_0.html#autotoc_md378", null ]
              ] ],
              [ "Libraries", "v3_0_0.html#autotoc_md379", [
                [ "YARP_OS", "v3_0_0.html#autotoc_md380", null ],
                [ "YARP_sig", "v3_0_0.html#autotoc_md381", null ]
              ] ],
              [ "Carriers", "v3_0_0.html#autotoc_md382", null ],
              [ "Tools", "v3_0_0.html#autotoc_md383", [
                [ "<tt>yarpidl_thrift</tt>", "v3_0_0.html#autotoc_md384", null ],
                [ "<tt>yarpdatadumper</tt>", "v3_0_0.html#autotoc_md385", null ],
                [ "<tt>yarpidl_rosmsg</tt>", "v3_0_0.html#autotoc_md386", null ]
              ] ],
              [ "Devices", "v3_0_0.html#autotoc_md387", [
                [ "<tt>ControlBoardWrapper</tt>", "v3_0_0.html#autotoc_md388", null ]
              ] ],
              [ "Bindings", "v3_0_0.html#autotoc_md389", [
                [ "IMotorEncoders interface bindings", "v3_0_0.html#autotoc_md390", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v3_0_0.html#autotoc_md391", [
              [ "Libraries", "v3_0_0.html#autotoc_md392", [
                [ "<tt>YARP_OS</tt>", "v3_0_0.html#autotoc_md393", null ],
                [ "<tt>GUIs</tt>", "v3_0_0.html#autotoc_md394", null ]
              ] ]
            ] ],
            [ "Contributors", "v3_0_0.html#autotoc_md395", null ]
          ] ]
        ] ],
        [ "YARP 2.3.72.1 (2018-06-11)", "v2_3_72_1.html", [
          [ "YARP 2.3.72.1 Release Notes", "v2_3_72_1.html#autotoc_md338", [
            [ "Bug Fixes", "v2_3_72_1.html#autotoc_md339", [
              [ "Build System", "v2_3_72_1.html#autotoc_md340", null ],
              [ "CMake Modules", "v2_3_72_1.html#autotoc_md341", null ],
              [ "Libraries", "v2_3_72_1.html#autotoc_md342", [
                [ "<tt>YARP_sig</tt>", "v2_3_72_1.html#autotoc_md343", null ],
                [ "<tt>YARP_dev</tt>", "v2_3_72_1.html#autotoc_md344", null ],
                [ "<tt>YARP_serversql</tt>", "v2_3_72_1.html#autotoc_md345", null ],
                [ "<tt>YARP_OS</tt>", "v2_3_72_1.html#autotoc_md346", null ]
              ] ],
              [ "GUIs", "v2_3_72_1.html#autotoc_md347", [
                [ "yarpscope", "v2_3_72_1.html#autotoc_md348", null ],
                [ "yarpmanager", "v2_3_72_1.html#autotoc_md349", null ],
                [ "yarpmotorgui", "v2_3_72_1.html#autotoc_md350", null ],
                [ "yarplogger", "v2_3_72_1.html#autotoc_md351", null ]
              ] ],
              [ "Devices", "v2_3_72_1.html#autotoc_md352", [
                [ "<tt>ControlBoardRemapper</tt>", "v2_3_72_1.html#autotoc_md353", null ],
                [ "<tt>depthCamera</tt>", "v2_3_72_1.html#autotoc_md354", null ],
                [ "<tt>AnalogWrapper</tt>", "v2_3_72_1.html#autotoc_md355", null ]
              ] ],
              [ "Bindings", "v2_3_72_1.html#autotoc_md356", null ]
            ] ],
            [ "Contributors", "v2_3_72_1.html#autotoc_md357", null ]
          ] ]
        ] ],
        [ "YARP 2.3.72 (2018-02-12)", "v2_3_72.html", [
          [ "YARP 2.3.72 Release Notes", "v2_3_72.html#autotoc_md311", [
            [ "Important Changes", "v2_3_72.html#autotoc_md312", [
              [ "Libraries", "v2_3_72.html#autotoc_md313", [
                [ "<tt>YARP_OS</tt>", "v2_3_72.html#autotoc_md314", null ]
              ] ]
            ] ],
            [ "New Features", "v2_3_72.html#autotoc_md315", [
              [ "Libraries", "v2_3_72.html#autotoc_md316", [
                [ "<tt>YARP_OS</tt>", "v2_3_72.html#autotoc_md317", null ],
                [ "<tt>YARP_dev</tt>", "v2_3_72.html#autotoc_md318", null ],
                [ "<tt>YARP_serversql</tt>", "v2_3_72.html#autotoc_md319", null ]
              ] ],
              [ "Carriers", "v2_3_72.html#autotoc_md320", null ],
              [ "Devices", "v2_3_72.html#autotoc_md321", [
                [ "<tt>ovrheadset</tt>", "v2_3_72.html#autotoc_md322", null ],
                [ "<tt>Map2DServer</tt>", "v2_3_72.html#autotoc_md323", null ],
                [ "<tt>laserHokuyo</tt>", "v2_3_72.html#autotoc_md324", null ]
              ] ],
              [ "GUIs", "v2_3_72.html#autotoc_md325", [
                [ "<tt>yarpmanager</tt>", "v2_3_72.html#autotoc_md326", null ]
              ] ],
              [ "RTF Plugins", "v2_3_72.html#autotoc_md327", null ],
              [ "Bindings", "v2_3_72.html#autotoc_md328", [
                [ "Java", "v2_3_72.html#autotoc_md329", null ]
              ] ]
            ] ],
            [ "Bug Fixes", "v2_3_72.html#autotoc_md330", [
              [ "Libraries", "v2_3_72.html#autotoc_md331", [
                [ "<tt>YARP_OS</tt>", "v2_3_72.html#autotoc_md332", null ],
                [ "<tt>YARP_sig</tt>", "v2_3_72.html#autotoc_md333", null ]
              ] ],
              [ "GUIs", "v2_3_72.html#autotoc_md334", [
                [ "yarpmanager", "v2_3_72.html#autotoc_md335", null ],
                [ "yarpdataplayer", "v2_3_72.html#autotoc_md336", null ]
              ] ]
            ] ],
            [ "Contributors", "v2_3_72.html#autotoc_md337", null ]
          ] ]
        ] ],
        [ "YARP 2.3.70.2 (2017-12-11)", "v2_3_70_2.html", [
          [ "YARP 2.3.70.2 Release Notes", "v2_3_70_2.html#autotoc_md298", [
            [ "Important Changes", "v2_3_70_2.html#autotoc_md299", [
              [ "Libraries", "v2_3_70_2.html#autotoc_md300", [
                [ "<tt>YARP_OS</tt>", "v2_3_70_2.html#autotoc_md301", null ],
                [ "<tt>YARP_math</tt>", "v2_3_70_2.html#autotoc_md302", null ]
              ] ],
              [ "Carriers", "v2_3_70_2.html#autotoc_md303", null ],
              [ "Build System", "v2_3_70_2.html#autotoc_md304", null ]
            ] ],
            [ "Bug Fixes", "v2_3_70_2.html#autotoc_md305", [
              [ "Libraries", "v2_3_70_2.html#autotoc_md306", [
                [ "<tt>YARP_OS</tt>", "v2_3_70_2.html#autotoc_md307", null ],
                [ "<tt>YARP_dev</tt>", "v2_3_70_2.html#autotoc_md308", null ]
              ] ],
              [ "Tools", "v2_3_70_2.html#autotoc_md309", null ]
            ] ],
            [ "Contributors", "v2_3_70_2.html#autotoc_md310", null ]
          ] ]
        ] ],
        [ "YARP 2.3.70.1 (2017-09-21)", "v2_3_70_1.html", [
          [ "YARP 2.3.70.1 Release Notes", "v2_3_70_1.html#autotoc_md286", [
            [ "Bug Fixes", "v2_3_70_1.html#autotoc_md287", [
              [ "CMake Modules", "v2_3_70_1.html#autotoc_md288", null ],
              [ "Libraries", "v2_3_70_1.html#autotoc_md289", [
                [ "YARP_OS", "v2_3_70_1.html#autotoc_md290", null ]
              ] ],
              [ "YARP_dev", "v2_3_70_1.html#autotoc_md291", [
                [ "YARP_manager", "v2_3_70_1.html#autotoc_md292", null ]
              ] ],
              [ "Devices", "v2_3_70_1.html#autotoc_md293", [
                [ "rplidar2", "v2_3_70_1.html#autotoc_md294", null ]
              ] ],
              [ "GUIs", "v2_3_70_1.html#autotoc_md295", [
                [ "yarpview", "v2_3_70_1.html#autotoc_md296", null ]
              ] ]
            ] ],
            [ "Contributors", "v2_3_70_1.html#autotoc_md297", null ]
          ] ]
        ] ],
        [ "YARP 2.3.70 (2017-06-15)", "v2_3_70.html", [
          [ "YARP 2.3.70 Release Notes", "v2_3_70.html#autotoc_md237", [
            [ "Important Changes", "v2_3_70.html#autotoc_md238", [
              [ "System Configuration", "v2_3_70.html#autotoc_md239", null ],
              [ "Build System", "v2_3_70.html#autotoc_md240", null ],
              [ "CMake Modules", "v2_3_70.html#autotoc_md241", null ],
              [ "Libraries", "v2_3_70.html#autotoc_md242", [
                [ "<tt>YARP_conf</tt>", "v2_3_70.html#autotoc_md243", null ],
                [ "<tt>YARP_OS</tt>", "v2_3_70.html#autotoc_md244", null ],
                [ "<tt>YARP_dev</tt>", "v2_3_70.html#autotoc_md245", null ],
                [ "<tt>YARP_math</tt>", "v2_3_70.html#autotoc_md246", null ]
              ] ]
            ] ],
            [ "New Features", "v2_3_70.html#autotoc_md247", [
              [ "CMake Modules", "v2_3_70.html#autotoc_md248", null ],
              [ "Libraries", "v2_3_70.html#autotoc_md249", [
                [ "<tt>YARP_OS</tt>", "v2_3_70.html#autotoc_md250", null ],
                [ "<tt>YARP_dev</tt>", "v2_3_70.html#autotoc_md251", null ],
                [ "<tt>YARP_math</tt>", "v2_3_70.html#autotoc_md252", null ]
              ] ],
              [ "Tools", "v2_3_70.html#autotoc_md253", [
                [ "<tt>yarpidl_rosmsg</tt>", "v2_3_70.html#autotoc_md254", null ]
              ] ],
              [ "GUIs", "v2_3_70.html#autotoc_md255", [
                [ "<tt>yarplaserscannergui</tt>", "v2_3_70.html#autotoc_md256", null ],
                [ "<tt>yarpview</tt>", "v2_3_70.html#autotoc_md257", null ],
                [ "<tt>yarpmotorgui</tt>:", "v2_3_70.html#autotoc_md258", null ],
                [ "<tt>yarpmanager</tt>", "v2_3_70.html#autotoc_md259", null ]
              ] ],
              [ "Carriers", "v2_3_70.html#autotoc_md260", null ],
              [ "Devices", "v2_3_70.html#autotoc_md261", [
                [ "<tt>AnalogWrapper</tt>", "v2_3_70.html#autotoc_md262", null ],
                [ "<tt>controlboardwrapper</tt>", "v2_3_70.html#autotoc_md263", null ],
                [ "<tt>TestFrameGrabber</tt>", "v2_3_70.html#autotoc_md264", null ],
                [ "<tt>ovrheadset</tt>", "v2_3_70.html#autotoc_md265", null ],
                [ "<tt>RemoteControlBoard</tt>", "v2_3_70.html#autotoc_md266", null ],
                [ "<tt>ServerFrameGrabber</tt>", "v2_3_70.html#autotoc_md267", null ],
                [ "<tt>TestFrameGrabber</tt>", "v2_3_70.html#autotoc_md268", null ]
              ] ],
              [ "RTF Plugins", "v2_3_70.html#autotoc_md269", null ],
              [ "Bindings", "v2_3_70.html#autotoc_md270", null ]
            ] ],
            [ "Bug Fixes", "v2_3_70.html#autotoc_md271", [
              [ "Libraries", "v2_3_70.html#autotoc_md272", [
                [ "<tt>YARP_OS</tt>", "v2_3_70.html#autotoc_md273", null ],
                [ "<tt>YARP_dev</tt>", "v2_3_70.html#autotoc_md274", null ]
              ] ],
              [ "Tools", "v2_3_70.html#autotoc_md275", [
                [ "<tt>yarprobotinterface</tt>", "v2_3_70.html#autotoc_md276", null ],
                [ "<tt>yarpidl_rosmsg</tt>", "v2_3_70.html#autotoc_md277", null ]
              ] ],
              [ "GUIs", "v2_3_70.html#autotoc_md278", [
                [ "<tt>yarpmotorgui</tt>", "v2_3_70.html#autotoc_md279", null ],
                [ "<tt>yarpmanager</tt>", "v2_3_70.html#autotoc_md280", null ]
              ] ],
              [ "Devices", "v2_3_70.html#autotoc_md281", [
                [ "<tt>laserFromDepth</tt>", "v2_3_70.html#autotoc_md282", null ],
                [ "<tt>RGBDSensorWrapper</tt>", "v2_3_70.html#autotoc_md283", null ],
                [ "<tt>imuBosch_BNO055</tt>", "v2_3_70.html#autotoc_md284", null ]
              ] ]
            ] ],
            [ "Contributors", "v2_3_70.html#autotoc_md285", null ]
          ] ]
        ] ],
        [ "YARP 2.3.68.1 (2017-06-15)", "v2_3_68_1.html", [
          [ "YARP 2.3.68.1 Release Notes", "v2_3_68_1.html#autotoc_md199", [
            [ "Important Changes", "v2_3_68_1.html#autotoc_md200", [
              [ "Build System", "v2_3_68_1.html#autotoc_md201", null ],
              [ "Devices", "v2_3_68_1.html#autotoc_md202", [
                [ "depthCamera", "v2_3_68_1.html#autotoc_md203", null ]
              ] ]
            ] ],
            [ "New Features", "v2_3_68_1.html#autotoc_md204", [
              [ "Build System", "v2_3_68_1.html#autotoc_md205", null ],
              [ "Devices", "v2_3_68_1.html#autotoc_md206", null ]
            ] ],
            [ "Bug Fixes", "v2_3_68_1.html#autotoc_md207", [
              [ "Build System", "v2_3_68_1.html#autotoc_md208", null ],
              [ "CMake Modules", "v2_3_68_1.html#autotoc_md209", null ],
              [ "Libraries", "v2_3_68_1.html#autotoc_md210", [
                [ "YARP_OS", "v2_3_68_1.html#autotoc_md211", null ],
                [ "YARP_sig", "v2_3_68_1.html#autotoc_md212", null ],
                [ "YARP_dev", "v2_3_68_1.html#autotoc_md213", null ],
                [ "YARP_math", "v2_3_68_1.html#autotoc_md214", null ]
              ] ],
              [ "Private libraries", "v2_3_68_1.html#autotoc_md215", [
                [ "YARP_manager", "v2_3_68_1.html#autotoc_md216", null ]
              ] ],
              [ "Tools", "v2_3_68_1.html#autotoc_md217", [
                [ "<tt>yarprobotinterface</tt>", "v2_3_68_1.html#autotoc_md218", null ],
                [ "<tt>yarpidl_rosmsg</tt>", "v2_3_68_1.html#autotoc_md219", null ],
                [ "<tt>yarpdataplayer</tt>", "v2_3_68_1.html#autotoc_md220", null ]
              ] ],
              [ "GUIs", "v2_3_68_1.html#autotoc_md221", [
                [ "yarpview", "v2_3_68_1.html#autotoc_md222", null ],
                [ "yarpscope", "v2_3_68_1.html#autotoc_md223", null ],
                [ "yarpmanager", "v2_3_68_1.html#autotoc_md224", null ],
                [ "yarplaserscannergui", "v2_3_68_1.html#autotoc_md225", null ],
                [ "yarpbatterygui", "v2_3_68_1.html#autotoc_md226", null ]
              ] ],
              [ "Carriers", "v2_3_68_1.html#autotoc_md227", null ],
              [ "Devices", "v2_3_68_1.html#autotoc_md228", [
                [ "fakeMotionControl", "v2_3_68_1.html#autotoc_md229", null ],
                [ "depthCamera", "v2_3_68_1.html#autotoc_md230", null ],
                [ "fakeLaser", "v2_3_68_1.html#autotoc_md231", null ],
                [ "rangeFinder2DWrapper", "v2_3_68_1.html#autotoc_md232", null ],
                [ "rpLidar", "v2_3_68_1.html#autotoc_md233", null ]
              ] ],
              [ "Bindings", "v2_3_68_1.html#autotoc_md234", null ]
            ] ],
            [ "Contributors", "v2_3_68_1.html#autotoc_md235", null ]
          ] ]
        ] ],
        [ "YARP 2.3.68 (2016-11-28)", "v2_3_68.html", [
          [ "YARP 2.3.68 Release Notes", "v2_3_68.html#autotoc_md174", [
            [ "Important Changes", "v2_3_68.html#autotoc_md175", [
              [ "Dependencies", "v2_3_68.html#autotoc_md176", null ],
              [ "YARP_OS", "v2_3_68.html#autotoc_md177", null ],
              [ "YARP_sig", "v2_3_68.html#autotoc_md178", null ],
              [ "YARP_dev", "v2_3_68.html#autotoc_md179", null ],
              [ "YARP_gsl", "v2_3_68.html#autotoc_md180", null ],
              [ "YARP_math", "v2_3_68.html#autotoc_md181", null ],
              [ "CMake Modules", "v2_3_68.html#autotoc_md182", null ],
              [ "Tools", "v2_3_68.html#autotoc_md183", null ],
              [ "GUIs", "v2_3_68.html#autotoc_md184", null ],
              [ "Devices", "v2_3_68.html#autotoc_md185", null ]
            ] ],
            [ "Bug Fixes", "v2_3_68.html#autotoc_md186", [
              [ "YARP_OS", "v2_3_68.html#autotoc_md187", null ],
              [ "Carriers", "v2_3_68.html#autotoc_md188", null ],
              [ "Devices", "v2_3_68.html#autotoc_md189", null ],
              [ "GUIs", "v2_3_68.html#autotoc_md190", null ]
            ] ],
            [ "New Features", "v2_3_68.html#autotoc_md191", [
              [ "YARP_OS", "v2_3_68.html#autotoc_md192", null ],
              [ "YARP_math", "v2_3_68.html#autotoc_md193", null ],
              [ "YARP_dev", "v2_3_68.html#autotoc_md194", null ],
              [ "Carriers", "v2_3_68.html#autotoc_md195", null ],
              [ "Devices", "v2_3_68.html#autotoc_md196", null ],
              [ "GUIs", "v2_3_68.html#autotoc_md197", null ]
            ] ],
            [ "Contributors", "v2_3_68.html#autotoc_md198", null ]
          ] ]
        ] ],
        [ "YARP 2.3.66.2 (2016-11-28)", "v2_3_66_2.html", [
          [ "YARP 2.3.66.2 Release Notes", "v2_3_66_2.html#autotoc_md166", [
            [ "Important Changes", "v2_3_66_2.html#autotoc_md167", null ],
            [ "Bug Fixes", "v2_3_66_2.html#autotoc_md168", [
              [ "YARP_OS", "v2_3_66_2.html#autotoc_md169", null ],
              [ "YARP_dev", "v2_3_66_2.html#autotoc_md170", null ],
              [ "GUIs", "v2_3_66_2.html#autotoc_md171", null ],
              [ "Devices", "v2_3_66_2.html#autotoc_md172", null ]
            ] ],
            [ "Contributors", "v2_3_66_2.html#autotoc_md173", null ]
          ] ]
        ] ],
        [ "YARP 2.3.66.1 (2016-10-20)", "v2_3_66_1.html", [
          [ "YARP 2.3.66.1 Release Notes", "v2_3_66_1.html#autotoc_md153", [
            [ "Important Changes", "v2_3_66_1.html#autotoc_md154", [
              [ "YARP_dev", "v2_3_66_1.html#autotoc_md155", null ]
            ] ],
            [ "Bug Fixes", "v2_3_66_1.html#autotoc_md156", [
              [ "YARP_OS", "v2_3_66_1.html#autotoc_md157", null ],
              [ "YARP_DEV", "v2_3_66_1.html#autotoc_md158", null ],
              [ "Modules", "v2_3_66_1.html#autotoc_md159", null ],
              [ "Tools", "v2_3_66_1.html#autotoc_md160", null ],
              [ "GUIs", "v2_3_66_1.html#autotoc_md161", null ],
              [ "IDLs", "v2_3_66_1.html#autotoc_md162", null ],
              [ "Bindings", "v2_3_66_1.html#autotoc_md163", null ],
              [ "Build System", "v2_3_66_1.html#autotoc_md164", null ]
            ] ],
            [ "Contributors", "v2_3_66_1.html#autotoc_md165", null ]
          ] ]
        ] ],
        [ "YARP 2.3.66 (2016-06-01)", "v2_3_66.html", [
          [ "YARP 2.3.66 Release Notes", "v2_3_66.html#autotoc_md144", [
            [ "Important Changes", "v2_3_66.html#autotoc_md145", [
              [ "YARP_dev", "v2_3_66.html#autotoc_md146", null ]
            ] ],
            [ "Bug Fixes", "v2_3_66.html#autotoc_md147", [
              [ "CMake Modules", "v2_3_66.html#autotoc_md148", null ],
              [ "YARP_dev", "v2_3_66.html#autotoc_md149", null ],
              [ "Modules", "v2_3_66.html#autotoc_md150", null ],
              [ "GUIs", "v2_3_66.html#autotoc_md151", null ]
            ] ],
            [ "Contributors", "v2_3_66.html#autotoc_md152", null ]
          ] ]
        ] ],
        [ "YARP 2.3.65 (2016-05-13)", "v2_3_65.html", [
          [ "YARP 2.3.65 Release Notes", "v2_3_65.html#autotoc_md129", [
            [ "Important Changes", "v2_3_65.html#autotoc_md130", null ],
            [ "Bug Fixes", "v2_3_65.html#autotoc_md131", [
              [ "YARP_OS", "v2_3_65.html#autotoc_md132", null ]
            ] ],
            [ "New Features", "v2_3_65.html#autotoc_md133", [
              [ "YARP_OS", "v2_3_65.html#autotoc_md134", null ],
              [ "yarprobotinterface", "v2_3_65.html#autotoc_md135", null ],
              [ "yarpmanager++", "v2_3_65.html#autotoc_md136", null ]
            ] ],
            [ "Deprecated Features", "v2_3_65.html#autotoc_md137", [
              [ "YARP_OS", "v2_3_65.html#autotoc_md138", null ],
              [ "YARP_dev", "v2_3_65.html#autotoc_md139", null ],
              [ "Devices", "v2_3_65.html#autotoc_md140", null ],
              [ "Tools", "v2_3_65.html#autotoc_md141", null ],
              [ "GUIs", "v2_3_65.html#autotoc_md142", null ]
            ] ],
            [ "Contributors", "v2_3_65.html#autotoc_md143", null ]
          ] ]
        ] ],
        [ "YARP 2.3.64 (2015-06-15)", "v2_3_64.html", [
          [ "Contributors", "v2_3_64.html#autotoc_md128", null ]
        ] ],
        [ "YARP 2.3.63 (2014-07-14)", "v2_3_63.html", [
          [ "Contributors", "v2_3_63.html#autotoc_md127", null ]
        ] ],
        [ "YARP 2.3.62 (2014-02-19)", "v2_3_62.html", [
          [ "Contributors", "v2_3_62.html#autotoc_md126", null ]
        ] ],
        [ "YARP 2.3.61 (2014-01-31)", "v2_3_61.html", [
          [ "Contributors", "v2_3_61.html#autotoc_md125", null ]
        ] ],
        [ "YARP 2.3.60 (2014-01-29)", "v2_3_60.html", [
          [ "Contributors", "v2_3_60.html#autotoc_md124", null ]
        ] ],
        [ "YARP 2.3.22 (2013-07-26)", "v2_3_22.html", [
          [ "Contributors", "v2_3_22.html#autotoc_md119", null ]
        ] ],
        [ "YARP 2.3.21 (2013-07-08)", "v2_3_21.html", [
          [ "Contributors", "v2_3_21.html#autotoc_md118", null ]
        ] ],
        [ "YARP 2.3.20.1 (2012-12-19)", "v2_3_20_1.html", [
          [ "Contributors", "v2_3_20_1.html#autotoc_md117", null ]
        ] ],
        [ "YARP 2.3.20 (2012-11-23)", "v2_3_20.html", [
          [ "Contributors", "v2_3_20.html#autotoc_md116", null ]
        ] ],
        [ "YARP 2.3.19 (2012-07-05)", "v2_3_19.html", [
          [ "Contributors", "v2_3_19.html#autotoc_md114", null ]
        ] ],
        [ "YARP 2.3.15 (2012-01-27)", "v2_3_15.html", [
          [ "Contributors", "v2_3_15.html#autotoc_md113", null ]
        ] ],
        [ "YARP 2.3.14 (2011-12-13)", "v2_3_14.html", [
          [ "Contributors", "v2_3_14.html#autotoc_md112", null ]
        ] ],
        [ "YARP 2.3.12 (2011-09-13)", "v2_3_12.html", [
          [ "Contributors", "v2_3_12.html#autotoc_md111", null ]
        ] ],
        [ "YARP 2.3.10 (2011-08-19)", "v2_3_10.html", [
          [ "Contributors", "v2_3_10.html#autotoc_md110", null ]
        ] ],
        [ "YARP 2.3.9 (2011-08-19)", "v2_3_9.html", [
          [ "Contributors", "v2_3_9.html#autotoc_md359", null ]
        ] ],
        [ "YARP 2.3.8 (2011-07-25)", "v2_3_8.html", [
          [ "Contributors", "v2_3_8.html#autotoc_md358", null ]
        ] ],
        [ "YARP 2.3.7 (2011-07-22)", "v2_3_7.html", [
          [ "Contributors", "v2_3_7.html#autotoc_md236", null ]
        ] ],
        [ "YARP 2.3.6 (2011-07-11)", "v2_3_6.html", [
          [ "Contributors", "v2_3_6.html#autotoc_md123", null ]
        ] ],
        [ "YARP 2.3.5 (2011-06-24)", "v2_3_5.html", [
          [ "Contributors", "v2_3_5.html#autotoc_md122", null ]
        ] ],
        [ "YARP 2.3.4 (2011-05-27)", "v2_3_4.html", [
          [ "Contributors", "v2_3_4.html#autotoc_md121", null ]
        ] ],
        [ "YARP 2.3.3 (2010-12-17)", "v2_3_3.html", [
          [ "Contributors", "v2_3_3.html#autotoc_md120", null ]
        ] ],
        [ "YARP 2.3.2 (2010-11-29)", "v2_3_2.html", [
          [ "Contributors", "v2_3_2.html#autotoc_md115", null ]
        ] ],
        [ "YARP 2.3.1 (2010-09-21)", "v2_3_1.html", [
          [ "Contributors", "v2_3_1.html#autotoc_md109", null ]
        ] ],
        [ "YARP 2.3.0 (2010-07-01)", "v2_3_0.html", [
          [ "Contributors", "v2_3_0.html#autotoc_md108", null ]
        ] ],
        [ "YARP 2.2.7 (2010-05-04)", "v2_2_7.html", [
          [ "Contributors", "v2_2_7.html#autotoc_md107", null ]
        ] ],
        [ "YARP 2.2.6 (2010-01-20)", "v2_2_6.html", [
          [ "Contributors", "v2_2_6.html#autotoc_md106", null ]
        ] ],
        [ "YARP 2.2.5 (2009-12-04)", "v2_2_5.html", [
          [ "Contributors", "v2_2_5.html#autotoc_md105", null ]
        ] ],
        [ "YARP 2.2.4 (2009-09-09)", "v2_2_4.html", [
          [ "Contributors", "v2_2_4.html#autotoc_md104", null ]
        ] ],
        [ "YARP 2.2.3 (2009-05-22)", "v2_2_3.html", [
          [ "Contributors", "v2_2_3.html#autotoc_md103", null ]
        ] ],
        [ "YARP 2.2.2 (2008-11-20)", "v2_2_2.html", [
          [ "Contributors", "v2_2_2.html#autotoc_md102", null ]
        ] ],
        [ "YARP 2.2.1 (2008-07-08)", "v2_2_1.html", [
          [ "Contributors", "v2_2_1.html#autotoc_md101", null ]
        ] ],
        [ "YARP 2.2.0 (2008-04-09)", "v2_2_0.html", [
          [ "Contributors", "v2_2_0.html#autotoc_md100", null ]
        ] ],
        [ "YARP 2.1.9 (2008-17-03)", "v2_1_9.html", [
          [ "Contributors", "v2_1_9.html#autotoc_md99", null ]
        ] ],
        [ "YARP 2.1.8 (2007-11-20)", "v2_1_8.html", [
          [ "Contributors", "v2_1_8.html#autotoc_md98", null ]
        ] ],
        [ "YARP 2.1.7 (2007-09-25)", "v2_1_7.html", [
          [ "Contributors", "v2_1_7.html#autotoc_md97", null ]
        ] ],
        [ "YARP 2.1.6 (2007-07-26)", "v2_1_6.html", [
          [ "Contributors", "v2_1_6.html#autotoc_md96", null ]
        ] ],
        [ "YARP 2.1.5 (2007-06-04)", "v2_1_5.html", [
          [ "Contributors", "v2_1_5.html#autotoc_md95", null ]
        ] ],
        [ "YARP 2.1.4 (2007-04-04)", "v2_1_4.html", [
          [ "Contributors", "v2_1_4.html#autotoc_md94", null ]
        ] ],
        [ "YARP 2.1.3 (2007-02-22)", "v2_1_3.html", [
          [ "Contributors", "v2_1_3.html#autotoc_md93", null ]
        ] ],
        [ "YARP 2.1.0 (2006-10-28)", "v2_1_0.html", [
          [ "Contributors", "v2_1_0.html#autotoc_md92", null ]
        ] ],
        [ "YARP 2.0.4 (2006-07-05)", "v2_0_4.html", [
          [ "Contributors", "v2_0_4.html#autotoc_md91", null ]
        ] ]
      ] ],
      [ "Contributing to YARP", "contributing.html", [
        [ "Code Style", "contributing.html#autotoc_md1207", [
          [ "C++", "contributing.html#autotoc_md1208", [
            [ "Header guards", "contributing.html#autotoc_md1209", null ]
          ] ],
          [ "CMake", "contributing.html#autotoc_md1210", null ],
          [ "Git", "contributing.html#autotoc_md1211", null ]
        ] ],
        [ "Workflow", "contributing.html#autotoc_md1212", [
          [ "Stable branches: yarp-3.x", "contributing.html#autotoc_md1213", null ],
          [ "Development branch: master", "contributing.html#autotoc_md1215", null ],
          [ "Example", "contributing.html#autotoc_md1216", null ],
          [ "Terminology", "contributing.html#autotoc_md1217", null ]
        ] ],
        [ "Policies", "contributing.html#autotoc_md1218", [
          [ "Deprecated Features", "contributing.html#autotoc_md1219", null ],
          [ "Impl Classes", "contributing.html#autotoc_md1220", null ],
          [ "Supported Systems", "contributing.html#autotoc_md1221", null ]
        ] ]
      ] ],
      [ "Deprecated List", "deprecated.html", null ],
      [ "Todo List", "todo.html", null ]
    ] ],
    [ "API Documentation", "usergroup1.html", [
      [ "Namespace List", "namespaces.html", [
        [ "Namespace List", "namespaces.html", "namespaces_dup" ],
        [ "Namespace Members", "namespacemembers.html", [
          [ "All", "namespacemembers.html", "namespacemembers_dup" ],
          [ "Functions", "namespacemembers_func.html", "namespacemembers_func" ],
          [ "Variables", "namespacemembers_vars.html", null ],
          [ "Typedefs", "namespacemembers_type.html", null ],
          [ "Enumerations", "namespacemembers_enum.html", null ],
          [ "Enumerator", "namespacemembers_eval.html", null ]
        ] ]
      ] ],
      [ "Class List", "annotated.html", [
        [ "Class List", "annotated.html", "annotated_dup" ],
        [ "Class Index", "classes.html", null ],
        [ "Class Hierarchy", "hierarchy.html", "hierarchy" ],
        [ "Class Members", "functions.html", [
          [ "All", "functions.html", "functions_dup" ],
          [ "Functions", "functions_func.html", "functions_func" ],
          [ "Variables", "functions_vars.html", "functions_vars" ],
          [ "Typedefs", "functions_type.html", "functions_type" ],
          [ "Enumerations", "functions_enum.html", null ],
          [ "Enumerator", "functions_eval.html", "functions_eval" ],
          [ "Properties", "functions_prop.html", null ],
          [ "Related Symbols", "functions_rela.html", null ]
        ] ]
      ] ],
      [ "File List", "files.html", [
        [ "File List", "files.html", "files_dup" ],
        [ "File Members", "globals.html", [
          [ "All", "globals.html", "globals_dup" ],
          [ "Functions", "globals_func.html", "globals_func" ],
          [ "Variables", "globals_vars.html", "globals_vars" ],
          [ "Typedefs", "globals_type.html", null ],
          [ "Enumerations", "globals_enum.html", null ],
          [ "Enumerator", "globals_eval.html", null ],
          [ "Macros", "globals_defs.html", "globals_defs" ]
        ] ]
      ] ],
      [ "Examples", "examples.html", "examples" ]
    ] ]
  ] ]
];

var NAVTREEINDEX =
[
"AbstractCarrier_8cpp.html",
"CameraConfigData_8h_source.html",
"ControlBoard__nws__yarp__ParamsParser_8cpp_source.html",
"FakeDeviceWrapper_8cpp_source.html",
"FakeSpeechTranscription_8cpp.html",
"GenericVocabs_8h.html#ac991d7fbc5519a47d950cc81e29c76fb",
"IControlMode_8h.html#a878eda2916a3ae88b29da4068cde68d2aa0ab0427f152a8b4a364a4cca4c1ae50",
"IFrameGrabberImageTest_8h.html#a405b4c3d7a86e7a7224b8a18a7ba452e",
"IMotorTest_8h_source.html",
"ISpeechSynthesizerMsgs_2idl__generated__code_2return__set__language_8h.html",
"Image_8copyPixels_8cpp.html#a64fad0103eb79783f7346bdd45ccf5aa",
"ImplementVirtualAnalogSensor_8cpp_source.html",
"Localization2D__nws__ros2_8cpp_source.html",
"Map2D__nwc__yarp__ParamsParser_8cpp_source.html",
"MonitorPython_8h_source.html",
"NetType_8cpp_source.html",
"PidEnums_8h.html#a91748b7a7c83ad7214ffbc6d1490c189a349e3fc84c466b80f5c443619e566d5d",
"PortAudioRecorderDeviceDriver__ParamsParser_8h.html",
"RGBDSensor__nwc__yarp_8cpp.html#ac30457003d31e580558c6b110f0e1721",
"Ros2RGBDConversionUtils_8cpp_source.html",
"ShmemLogComponent_8cpp.html#a77405b31505431c8b8e16389312cf9e8",
"TcpCarrier_8h_source.html",
"Types_8h.html#af28ddeab763114e182691c93262dd19fa30d7b078eaec3a68dd48a901e2caabc8",
"WireState_8h.html",
"channelprioritization.html#why",
"classAudioRecorder__nwc__yarp.html#a8012bb74a01f74943e6c87682d1cd7da",
"classBattery__nws__yarp.html#ad0bc9c3b337a0aaeb2879de440adbf47",
"classBuilderScene.html#add979c91cbbe80cd3f8072a2de49881f",
"classControlBoardMsgs.html#a46348864fdab8dcc938f746e2714cdbb",
"classControlBoardMsgs__calibrateAxisWithParamsRPC__helper_1_1Command.html#a26cc1dc86a77bf2b31d62b5a5439d4db",
"classControlBoardMsgs__checkMotionDoneOneRPC__helper_1_1Command.html#a6f30f853dbff2c6d9095b9c04e6bc6ff",
"classControlBoardMsgs__getAutoBrakeEnabledRPC__helper_1_1Command.html#a7a68b333aaf2ec3b516df164b14851dc",
"classControlBoardMsgs__getControlModeOneRPC__helper_1_1Command.html#ac4353f67d6161032e78173644ee48f11",
"classControlBoardMsgs__getDutyCycleAllRPC__helper_1_1Reply.html#ac2b32408b3c0945894dd1db347441d92",
"classControlBoardMsgs__getEncoderTimedAllRPC__helper.html#a7fb6d7cc068ae110c4dcba6a8a2c5726",
"classControlBoardMsgs__getInteractionModesGroupRPC__helper.html#a9945d84a9e80bac34cc73c1b74e57960",
"classControlBoardMsgs__getMotorEncoderCountsPerRevolutionRPC__helper.html#af6d38d868f026ec2154586fdd24e8268",
"classControlBoardMsgs__getNominalCurrentRPC__helper_1_1Command.html#a3ceee86e242611f34560a8edfe035f4e",
"classControlBoardMsgs__getPidErrorLimitsRPC__helper_1_1Command.html#a7ba79d610985c70ac1e9e9476f18b006",
"classControlBoardMsgs__getPidOutputRPC__helper_1_1Command.html",
"classControlBoardMsgs__getPowerSupplyVoltageRPC__helper.html#a889b5054a27a6902ef65d5488a2bd5f9",
"classControlBoardMsgs__getRefPositionOneRPC__helper_1_1Command.html#a3793145f18b39db861e9122557922e88",
"classControlBoardMsgs__getRemoteVariableRPC__helper_1_1Command.html#a0ddacfce20b9ff8287a59676b06bce1e",
"classControlBoardMsgs__getTargetVelocityOneRPC__helper_1_1Command.html#a850e57341a7b444e74b32bafcb0927e4",
"classControlBoardMsgs__getTrajAccelerationGroupRPC__helper_1_1Reply.html#a29e768dd587ab9eb3face583ac5caae8",
"classControlBoardMsgs__homingWholePartRPC__helper_1_1Reply.html#aded1c232b7736bdb4af14897674704f1",
"classControlBoardMsgs__positionMoveGroupRPC__helper.html",
"classControlBoardMsgs__resetEncoderAllRPC__helper.html",
"classControlBoardMsgs__setControlModeAllRPC__helper.html#a22937cb098ab1df0ac7baf34d1d30c9e",
"classControlBoardMsgs__setImpedanceOffsetRPC__helper_1_1Reply.html#a0c83281170cb86c06d1c624a9913c731",
"classControlBoardMsgs__setMotorEncoderCountsPerRevolutionRPC__helper_1_1Command.html#a4ff7c67c746916e8b4e5a774702afbfe",
"classControlBoardMsgs__setPidErrorLimitRPC__helper.html#afb83dc51baf6576e64db976ce894d056",
"classControlBoardMsgs__setPidsRPC__helper.html",
"classControlBoardMsgs__setRefDutyCycleGroupRPC__helper_1_1Reply.html",
"classControlBoardMsgs__setRefTorqueOneRPC__helper_1_1Command.html#a6ad355a76cdb17dd0f2a64f43ef26475",
"classControlBoardMsgs__setTrajAccelerationsAllRPC__helper.html#afc15e0b5d9b2f6e1aec6b3816e58df7e",
"classControlBoardMsgs__stopGroupRPC__helper.html#acb2cc9ca95dc30b6d867bed47a8df29f",
"classControlBoardRPCd.html#a573f8463d9b352cff7bd08c73c78f153",
"classControlBoardRemappingEngine.html#a6a3c0a489f6bd82b1f40315eb52492e7",
"classControlBoard__nwc__yarp.html#a8199d2ba283d6731d776c56ca663820b",
"classConversationModel.html",
"classDeviceBundler__ParamsParser.html#acfbf187c583957bc793549ee13cc8271",
"classFSM_1_1StateMachineBase.html#a9cf85554b4835ff7720dbce21314335b",
"classFakeBatteryService__getBatteryStatusString__helper_1_1Command.html#ad743e8ffb5c6fb446817f0b49d6104e6",
"classFakeBatteryService__setBatteryStatus__helper_1_1Reply.html#a20e82643f793a1a3e8dd362e6bf2a131",
"classFakeDepthCameraDriver__mini.html#a5eda1ea2007aba5c7f8b24cae0e9f849",
"classFakeFrameGrabber__ParamsParser.html#a5b9dd654d7d7032ea63daece50470a0a",
"classFakeLaser.html#a0b03052a92113643b56583c3480bbc01",
"classFakeLaserWithMotor.html#af62ceb53f9be7728742741da50173de3a50a80955d8103a12da9fdc00f4dbbc6e",
"classFakeMotionControl.html#a357bb9e429c246eb6b102ffda89d33c4",
"classFakeMotionControl.html#acdbc27e95450198789785d5c40114e86",
"classFakeNavigation.html#a343664174e45052f625152861f7afaa8",
"classFakeSerialPort__ParamsParser.html#ad7d309e86db4b8b8191d7e00ed0c90cf",
"classFakeTestMsgs__doSomethingUnimplementedRPC__helper.html#a97ef849dd71c2480b667ba82bdbfbf92",
"classFrameGrabberMsgs.html#a108090ed5f3ee255a67c3627e61e1a2c",
"classFrameGrabberMsgs__getColorCodingMaskDC1394RPC__helper.html#a5adf3db439bd2da5e149bf135dd1b16c",
"classFrameGrabberMsgs__getHeightRPC__helper.html#ae9b68e50d5fd0cc249fad52eab0c1cc2",
"classFrameGrabberMsgs__getRgbHeightRPC__helper_1_1Command.html#ac2ed894c3e92ffc18ebe0a95ed2dce8e",
"classFrameGrabberMsgs__getVideoModeMaskDC1394RPC__helper.html#a766c23c271f1ef0c81796e4b748078eb",
"classFrameGrabberMsgs__setActiveRPC__helper.html#aaae79d1a7d13c2dac0b825bf8a859250",
"classFrameGrabberMsgs__setFeature1RPC__helper.html#a98698b698e772c7c8b1934e3f427c9a2",
"classFrameGrabberMsgs__setPowerDC1394RPC__helper.html#a16c42672437a4f2a45edd214d276cfdd",
"classFrameGrabberOf__ForwarderWithStream.html",
"classFrameTransformGetMultiplexer.html#a6d692ea04b87af5701f991e51af2d947",
"classFrameTransformStorageSetRPC.html#a2dc285f51dba1bcbf5ff4830ce4db861",
"classGPTDevice__ParamsParser.html#aad8b8bc271d9f576d9453d1168c9ca80",
"classGptTranscribeDevice.html#ac697d3d0ec5e8bd90ef1e16e9e876a61",
"classIAudioGrabberMsgs__getRecordingAudioBufferMaxSize__RPC__helper_1_1Command.html#a95cff737b1e6c9d4f223ee2b16db3d5d",
"classIAudioGrabberMsgs__stopRecording__RPC__helper_1_1Command.html#a9a224d4649e76de6418e8568b91af3c3",
"classIChatBotMsgs__setLanguageRPC__helper_1_1Command.html#a0724bee5269970706a8a30f580955ec2",
"classIFrameGrabberControlDC1394Msgs__return__getVideoModeMaskDC1394.html#affb147414838de857dee937ee6d20f74",
"classIFrameGrabberImageOf__return__getWidth.html#aaa6a1ce88a52c1fad9c05c649ef4ba00",
"classILocalization2DMsgs__set__initial__pose2__RPC__helper.html#a1490f3872807bb4a0250c6c43680f48c",
"classIMap2DMsgs__clear__all__maps__RPC__helper_1_1Command.html",
"classIMap2DMsgs__delete__object__RPC__helper_1_1Command.html#aba63069eb92d36db4879eb46eb958709",
"classIMap2DMsgs__get__area__RPC__helper_1_1Reply.html#a0c089437227f821d34d673b7e170b2d1",
"classIMap2DMsgs__get__path__RPC__helper.html#a4239e9f12a8a7489c5e21343346b0592",
"classIMap2DMsgs__remove__map__RPC__helper.html#a717be7de2d27009474e15614e60d3b8a",
"classIMap2DMsgs__save__maps__collection__RPC__helper.html#a10e2bfa92128278f81892e219a4857d0",
"classIMap2DRPCd.html#ac651221d286eda74b97aa19c7d84eabe",
"classINavigation2DMsgs__get__current__navigation__map__RPC__helper_1_1Command.html#a9b01444514bbcb528d25898fa248f8a7",
"classINavigation2DMsgs__goto__target__by__relative__location1__RPC__helper_1_1Reply.html#aed0c1bbbbac38a7bc1da8b313f78b200",
"classINavigation2DVelocityActionsMsgs__getLastVelocityCommandRPC__helper.html#a680358b2cfb5bd323f1c4ea52b60e0c3",
"classIRGBVisualParamsMsgs__return__getRgbResolution.html#ac75e7d347392a73a2712c01ba00a364b",
"classIRangefinder2DMsgs__getScanRate__RPC__helper_1_1Command.html#ac8ff50277a8e3789a88e313a80167f74",
"classIRobotDescriptionMsgs__getAllDevicesRPC__helper_1_1Reply.html#ab41c07932a02da5bc456b743007e8f8c",
"classISimulatedWorldMsgsImpl.html#ae07941ae3ad43979595f8b5a55e3e9c3",
"classISimulatedWorldMsgs__enableGravity__helper_1_1Reply.html#a3c09914666636bb07703f59e9be8336f",
"classISimulatedWorldMsgs__makeModel__helper.html#a024f00e0c895561e04d92a75aaac00da",
"classISpeechSynthesizerMsgs__get__pitch__helper.html#a4adcd14a152ae4cf8d42f347c171431f",
"classISpeechSynthesizerMsgs__synthesize__helper.html#acd732ed8beeb800a1930338e7697de38",
"classInterfaceFoCApiMock.html#a09b0fbfa75a1df4f331fe3b7c08bc3a8",
"classJoypadControl__nws__yarp.html#afbd9733a19de4ba9bed2ebe87e3fee2f",
"classLastGoalStorage.html#a3c75515f93a59a3da5e24248bc359213",
"classLogModel.html#a353e46163a73f90855ac31111c035404a141386d32b3817cf44f46c846cda247c",
"classMap2DStorage.html#aebc0120ae3d9fc5f47a3df93d680aa01",
"classMessageStack_1_1Private.html",
"classMonitorBinding.html#a8aad6bce36cba407df1cfc0639c5c236",
"classMultipleAnalogSensorsClient.html#a922eee21add613a081fdadc7bce69484",
"classNavigation2D__nwc__yarp.html#a5bd508c1145b6faa107466e282401947",
"classNodeWidgetItem.html#ac42647bffa3913d20b0af3a75b2ac60a",
"classParameter.html#a2767fc6387a7e34e015db538d4d7d400",
"classPolyDriver_1_1Private.html#a40034ab2e0f7bc50ae311778ce115ec4",
"classPriorityCarrier.html#a90597ea828fc7242fab580da897e3dd2",
"classRGBDSensorMsgs.html#a339dcd83e770efbdbc766c27663488a5",
"classRGBDSensorMsgs__getDepthFOVRPC__helper_1_1Reply.html#a4eef9a7f3dca67e0267c9ebf0721358a",
"classRGBDSensorMsgs__getFeature1RPC__helper.html#ae31bd38e1464f81546ec2878fd1028fa",
"classRGBDSensorMsgs__getRgbImageRPC__helper_1_1Command.html#a2c2fbac0a25e36991c3732df299b17a0",
"classRGBDSensorMsgs__hasFeatureRPC__helper.html",
"classRGBDSensorMsgs__setDepthClipPlanesRPC__helper_1_1Reply.html#a77651aa86fdcfb2fa9c8495562ea1e90",
"classRGBDSensorMsgs__setOnePushRPC__helper_1_1Command.html#a805922a2b493df63041275aeb1483b55",
"classRGBDSensor__nws__yarp__ParamsParser.html#a8a31911e340a86e9d00e2a139a645bae",
"classRangefinder2D__nwc__yarp__ParamsParser.html",
"classResourceFinder_1_1Private.html#ae67cdb150859a9cfdfbbf04ede430293",
"classRobotDescription__nws__yarp__ParamsParser.html#adf25bc81d49efcae00c2ce7b882c6535",
"classSegFault__ParamsParser.html#a2b54e2eb158f5b77eebfeb9995c2d405",
"classServer.html#a6c85f9189a8b3fd5354407b5a7ae0409",
"classSimulatedWorld__nws__yarp.html#affd646aae330e4aa28484ed61305f138",
"classStateExtendedInputPort.html",
"classTestMultipleContainers__testMap2__helper_1_1Command.html#affa3f56dbe36a5cbef5afac0b813a0f3",
"classTest__numbers2.html#af76fd043d73a8066f16b15f94546f811",
"classUSBCameraDriver.html#ae1a81f47316de21ba24c09f44568d685",
"classWatchdog.html#aa9f6b1b5e12e493cd981d488c3651385",
"classaction__class.html#a80cddbb6214eba2bb3cf5307fdabb429",
"classpylonCameraDriver.html#ab79a5685d46650e86ef8d555d4690f13",
"classreturn__getAllTransforms.html#a12265e0419f79375c03e4fe3c1b5cef9",
"classreturn__getEncoderAccelerationAll.html#a4814ee1a79caed297f2fc40384545d9c",
"classreturn__getMotorEncoderAll.html#a8f650240631222ad3bdd61bf0b409c67",
"classreturn__getPidOutput.html",
"classreturn__getRefVelocityOne.html#a89969ee592b8cf322e303c8a33fa152b",
"classreturn__getTrajSpeedsGroup.html#a0375a09eca5e4e103c33379e7854b24c",
"classreturn__get__last__velocity__command.html#ab259930938e8a261db71e5a196a12a8c",
"classreturn__set__pitch.html#ab8f817f8167ebc9fe23aa24b09490fbc",
"classxHandControlBoard__ParamsParser.html#a63517e4573cf44b815229f2d91b93e67",
"classyarpActionsPlayer__IDL__resample__helper.html",
"classyarpActionsPlayer__IDL__stop__helper.html#a77eada56db2063a55dda9f12db66ab5c",
"classyarp_1_1dev_1_1AxisDataList.html#a02af20d3cac48465c2d05613cb346619",
"classyarp_1_1dev_1_1ControlBoardHelper.html#a3ecad481f3c28d75c11b4eb01708adf4",
"classyarp_1_1dev_1_1DeviceDriver.html#a43611e7b9f1b78da4cc1a76696ae0e09",
"classyarp_1_1dev_1_1ICartesianControl.html#a3e6d8ff73db8798b89ff41fb0326771d",
"classyarp_1_1dev_1_1IFrameTransform.html#a71b979915677e486fe399f3bc000823a",
"classyarp_1_1dev_1_1IJoypadControlMsgs__getAllAxes__helper.html#aecd266790f28c7ae84c4708d989303fd",
"classyarp_1_1dev_1_1IJoypadControlMsgs__getButton__helper.html#a0877eee858f7ca20c250ed55c5cb9b99",
"classyarp_1_1dev_1_1IJoypadControlMsgs__getStickCount__helper_1_1Command.html#a51f11ee90cbd079b5b633af7aed522fe",
"classyarp_1_1dev_1_1IJoypadControlMsgs__getTrackballCount__helper.html#a310e0b7155ede253566d3397838d99e2",
"classyarp_1_1dev_1_1ILLMMsgs__ask__helper_1_1Command.html#aadb200735e56700e584cef8117b4967b",
"classyarp_1_1dev_1_1ILLMMsgs__refreshConversation__helper.html#ac56e2790ab8084a63695c8db3de94c01",
"classyarp_1_1dev_1_1IPidControlRaw.html#a283246118d9401e58b88786a72549e35",
"classyarp_1_1dev_1_1ISixAxisForceTorqueSensors.html",
"classyarp_1_1dev_1_1ImplementAmplifierControl.html#af3775776061ae6b9a5f6a97f0549a5ba",
"classyarp_1_1dev_1_1ImplementImpedanceControl.html#a0d6331b031d2aa3e47d844d8f608d7c9",
"classyarp_1_1dev_1_1ImplementPidControl.html#a1478bb74a3fba396d55c50da68868488",
"classyarp_1_1dev_1_1ImplementTorqueControl.html#ac90b3e760bc40c4ae2d612d7bf711222",
"classyarp_1_1dev_1_1KeyboardJoypad_1_1Impl.html#a5eaa2f488b6309ae5c51a390d65a4a14",
"classyarp_1_1dev_1_1MobileBaseVelocityData.html#a13c199f887125805d78b5214ed332f31",
"classyarp_1_1dev_1_1Nav2D_1_1Map2DPath.html#a6019af6d1943e0c3cc58252578bc7a27",
"classyarp_1_1dev_1_1OdometryData6D.html#a45ca53494d57d7eda92ab4b04ef25978",
"classyarp_1_1dev_1_1PolyDriverList.html#abf3653c513662a5c148e0094f248a593",
"classyarp_1_1dev_1_1StubImplInteractionModeRaw.html#a89e33d6f213f097b0c34a327001f62e0",
"classyarp_1_1dev_1_1impl_1_1Buffer.html#a6d870d67018c341bca70cddbfb8296db",
"classyarp_1_1dev_1_1return__getStickCount.html#a4d5ed3e4e36f0acb4e2a0e2092ec341e",
"classyarp_1_1dev_1_1xHandControlBoard.html#a3ed1ba1ee49a902fae7b4a5f8dc6776b",
"classyarp_1_1dev_1_1xHandControlBoard.html#afb6c220936651af503ccdd8b87f08fac",
"classyarp_1_1manager_1_1Argument.html#a46fe4b74690bc5bbb58065eab4ab5407",
"classyarp_1_1manager_1_1Connection.html#a5ccf1abb907a5988b80938675bdc0ca3",
"classyarp_1_1manager_1_1Executable.html#af1af3d66867cb0fd36678a38aa5a6901",
"classyarp_1_1manager_1_1KnowledgeBase.html#a18b14f18026dfb2263cc28c742581667",
"classyarp_1_1manager_1_1Manager.html#a568642e4d6b39e7aef7ef13b090884ef",
"classyarp_1_1manager_1_1Module.html#af354509960167a6766092f9a68674d6e",
"classyarp_1_1manager_1_1Platform.html#a67d57f31e9f134bd439c5d9d12affb00",
"classyarp_1_1manager_1_1TextParser.html#a79ed0939137bebcfd2fe8d74687d90f7",
"classyarp_1_1math_1_1Quaternion.html#a16993621b341a1c324e3b6898f3aab0f",
"classyarp_1_1os_1_1AbstractCarrier.html#a99fbeeae8ff3e73c97746b6741cc1eab",
"classyarp_1_1os_1_1Bytes.html#add598a5394f38b32b317f170875cc054",
"classyarp_1_1os_1_1ConnectionReader.html#a81cef41af9af18633e5e9c9344a48a56",
"classyarp_1_1os_1_1DummyConnector.html",
"classyarp_1_1os_1_1Log.html#ae9a77067d6a13caa980682d0d8b6e552",
"classyarp_1_1os_1_1MultiNameSpace.html#aa58dff6dc3db048ab123b242ef9f1017",
"classyarp_1_1os_1_1NullConnection.html#ab62c77eecdfbd443c28d2fd4d52cbc82",
"classyarp_1_1os_1_1PeriodicThread.html#a4736a1755be97e14fd8c57c73414e8df",
"classyarp_1_1os_1_1PortCoreMsgs__addConnection__helper_1_1Command.html#aa4ff6ca78ae7f4beaffb96f45d2a18b6",
"classyarp_1_1os_1_1PortCoreMsgs__detachPortmonitorIn__helper.html#a5ab60c706adbd8062e3a4494c3aab26b",
"classyarp_1_1os_1_1PortCoreMsgs__getConnectionInfoIn__helper_1_1Reply.html#a2b580149fa0a7d07c5c70e93bed40a9e",
"classyarp_1_1os_1_1PortCoreMsgs__getConnectionQosIn__helper.html#af6f3df9b5d00209c563e69bb092d317f",
"classyarp_1_1os_1_1PortCoreMsgs__getPortmonitorParamsIn__helper_1_1Reply.html#affcfcf8f49b9908a24ac9d6cddea0841",
"classyarp_1_1os_1_1PortCoreMsgs__setConnectionParamsIn__helper_1_1Command.html#a5e4dfd5eaffe9897e3f23cec18d21d01",
"classyarp_1_1os_1_1PortCoreMsgs__setConnectionQosOut__helper_1_1Reply.html#a78c109889f17d932cdd12477dc07ff5b",
"classyarp_1_1os_1_1PortInfoData.html#a66d917281519e7733a87c952a27d1726",
"classyarp_1_1os_1_1RFPlugin.html#a635b9a4668d03e3ee99ef32483371241",
"classyarp_1_1os_1_1Searchable.html#acd76e4d5854a71655841ac109aff99d0",
"classyarp_1_1os_1_1StampWithFrameData.html#a3a239d1391f38b0b8459369e0d983bf6",
"classyarp_1_1os_1_1TerminatorMsgs__quit__helper_1_1Reply.html",
"classyarp_1_1os_1_1TypedReader.html#a58ea83a28e97c0e165827730fe48d596",
"classyarp_1_1os_1_1YarpDummyNameSpace.html#a2c55ea6ef72814791aa9fd973e30d9ff",
"classyarp_1_1os_1_1idl_1_1WireReader.html#a99a48322fc382e45bc4584913dbf3084",
"classyarp_1_1os_1_1impl_1_1BottleImpl.html#adeb5894e6db16b946928dd98ad6216b1",
"classyarp_1_1os_1_1impl_1_1DgramTwoWayStream.html#a992911e9087259b13977c5501c4e802d",
"classyarp_1_1os_1_1impl_1_1LocalCarrierStream.html#a5c876c78e16cee964f47b5d81226474e",
"classyarp_1_1os_1_1impl_1_1NameServer.html",
"classyarp_1_1os_1_1impl_1_1PortCoreAdapter.html#a00d370cca2ddd05459e40440961a7ee2",
"classyarp_1_1os_1_1impl_1_1PortDataModifier.html#ad745ca47f58f7138675ab4978c352dab",
"classyarp_1_1os_1_1impl_1_1SocketTwoWayStream.html#a2986c35daa017a6bb2e12c811316b89b",
"classyarp_1_1os_1_1impl_1_1StoreInt16.html#a640d1de56a297c40c71db96d6353b098",
"classyarp_1_1os_1_1impl_1_1StoreVocab32.html#a3ba6562690125b1a073c646971ba56a0",
"classyarp_1_1os_1_1impl_1_1ThreadImpl.html#a8693d3e6edbf107a8517b3f4e0e8763d",
"classyarp_1_1os_1_1return__getConnectionParams.html#a4282d7625671571134a8f63293b04dae",
"classyarp_1_1profiler_1_1NetworkProfilerBasic.html#ab5e144a40d4b32f72710f9c69d0448c5",
"classyarp_1_1robotinterface_1_1Device_1_1Private.html#a81ffb02c44eace6234d218f508b13cc0",
"classyarp_1_1robotinterface_1_1experimental_1_1Robot.html#a57ed6028a70910500639559282ec4357",
"classyarp_1_1robottestingframework_1_1jointsPosMotion.html#a09511f6e5a495082e6c8bf863b3ba75e",
"classyarp_1_1serversql_1_1impl_1_1SqliteTripleSource.html",
"classyarp_1_1sig_1_1AudioRecorderStatus.html#afe6932d41210b035da5ace0f9945a33b",
"classyarp_1_1sig_1_1ImageOf.html#ad6a135fc111b5114d38ea4adb3c1e85e",
"classyarp_1_1sig_1_1PointCloudBase.html#a201aa3da1a86e83e22ea320971ccbe6e",
"classyarp_1_1sig_1_1Vec2DOfSizetData.html#a5ae6fd06d91d6927c763c928ba1ae1db",
"classyarp_1_1sig_1_1audioBufferSizeData.html#a2841f6d36e588206d29606c30ae22124",
"classyarpdataplayer__IDL__getSliderPercentage__helper_1_1Command.html",
"classyarpdataplayer__IDL__step__helper_1_1Reply.html#a4d0fa404117693d9a8aa6869c9845b74",
"classyarpdataplayer__console__IDL__getFrame__helper.html#a6404a1643dee83c7ac5a411a5971f1f1",
"classyarpdataplayer__console__IDL__play__helper.html#acde0ea838be8d9768868450285445512",
"classyarpdataplayer__console__IDL__setStrict__helper_1_1Command.html#a042b7824595ad77d0464edcd1bb3da32",
"classyarprobotinterfaceRpc__get__robot__helper.html#af1cc44e14d07da2978d9f1a7282d78c9",
"compiler_8h.html#a2be3b4a7a602810a9d1a421cb380eedf",
"depthimage__compression__zfpTest_8cpp.html#a94b4f58e720a1b9796314f6cea5b67c4",
"dir_588143a63ec3c0a1ade9df223c4711d3.html",
"dir_bd8284baca8f8a6f440d0ebe81bb6363.html",
"dr__mp3_8h.html#a97a366a2c8d7913280e9b79838e62bf2",
"dr__wav_8h.html#af3da8b9a4d5c3f87e5228dac5c5a5516a31b77ad6fd73d0dcddd3806d952c81b8",
"frameGrabberMsgs_2idl__generated__code_2IFrameGrabberControlMsgs__return__getCameraDescription_8cpp.html",
"generator_8h.html#a4d25695473e2edab60ed6bd2acbcd6b1",
"group__yarpserver.html",
"install_yarp_windows.html",
"list_8h.html#a6795b0f37503488654aff05f6459e6f2",
"namespacemembers_s.html",
"namespaceyarp_1_1dev_1_1Ros2RGBDConversionUtils.html#a0a7252119b10d9e107760f0599b16bc0",
"namespaceyarp_1_1math.html#ac6a8b4e05b97b92f2e131a1fb5d9ca34",
"namespaceyarp_1_1sig.html#af23285fdf4c15c6bbc64e91bdb005748ad2a24d6fa49e483e112bcc57cb3414b5",
"piddlg_8cpp.html#a3418a594f6eb98aa3a3f346719860f0c",
"realsense2Tracking_8cpp_source.html",
"return__getEncoderTimedAll_8cpp_source.html",
"return__getRefTorqueOne_8h_source.html",
"return__get__paths__list_8cpp_source.html",
"sequencewindow_8cpp_source.html",
"structFakeLaser__ParamsParser_1_1parser__version__type.html",
"structRangefinder2DTransformer__ParamsParser_1_1parser__version__type.html#a2157c916b8a460d62589866404c87751",
"structdrmp3__config.html",
"structmOptions.html#a7186700b0aadad2c0e4deb7a388df388",
"structyarp_1_1dev_1_1FrameTransformContainer_1_1Iterator.html#a27aed9f3ea67a677964fa51de28a5824",
"structyarp_1_1os_1_1YarpTimerEvent.html#a60b31f61eac315cfaa02fe9d5d85e249",
"structyarp_1_1sig_1_1DataXYZNormal.html#a0461017bb22e438c68aa6c4f7fff6e80",
"swigluarun_8h.html#a949527c249dae8f656a2e6941ad3ce48",
"swigpythonrun_8h.html#ac67ecff3f1af17659582b9a4f90cf532",
"v2_3_2.html#autotoc_md115",
"v2_3_72_1.html#autotoc_md340",
"v3_1_1.html#autotoc_md577",
"v3_5_0.html#autotoc_md927",
"version_8h.html#add9367a1b216c1b0d0aae9d657971dbd",
"yarp_2src_2libYARP__run_2src_2yarp_2run_2api_8h.html",
"yarpbroker_8cpp.html#a7fcddab83f5d58be3ec4f0ec78ad3247",
"ymanager_8h_source.html"
];

var SYNCONMSG = 'click to disable panel synchronisation';
var SYNCOFFMSG = 'click to enable panel synchronisation';